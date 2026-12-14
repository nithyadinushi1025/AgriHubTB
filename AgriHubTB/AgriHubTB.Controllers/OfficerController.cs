
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

using AgriHubTB.Data;
using AgriHubTB.Models;
using AgriHubTB.DTOs;

namespace AgriHubTB.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OfficerController : ControllerBase
    {
        private readonly OfficerDbContext _context;
        private readonly IConfiguration _configuration;

        public OfficerController(
            OfficerDbContext context,
            IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }

        // POST: api/Officer/register

        [HttpPost("register")]
        public async Task<IActionResult> Register(
            [FromBody] OfficerRegisterDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            string email = dto.Email.Trim().ToLowerInvariant();

            bool emailExists = await _context.Officers
                .AnyAsync(o => o.Email == email);

            if (emailExists)
                return Conflict("Email already registered.");

            var officer = new Officer
            {
                FullName = dto.FullName.Trim(),
                Email = email,
                PasswordHash =
                    BCrypt.Net.BCrypt.HashPassword(dto.Password),
                Region = dto.Region.Trim(),
                IsActive = true
            };

            _context.Officers.Add(officer);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Officer registered successfully.",
                officerId = officer.OfficerId
            });
        }

        // POST: api/Officer/login

        [HttpPost("login")]
        public async Task<IActionResult> Login(
            [FromBody] OfficerLoginDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            string email = dto.Email.Trim().ToLowerInvariant();

            var officer = await _context.Officers
                .FirstOrDefaultAsync(o => o.Email == email);

            if (officer == null || !officer.IsActive)
                return Unauthorized("Invalid login details.");

            bool validPassword =
                BCrypt.Net.BCrypt.Verify(
                    dto.Password,
                    officer.PasswordHash);

            if (!validPassword)
                return Unauthorized("Invalid login details.");

            string? jwtKey = _configuration["Jwt:Key"];
            string? issuer = _configuration["Jwt:Issuer"];
            string? audience = _configuration["Jwt:Audience"];

            if (string.IsNullOrWhiteSpace(jwtKey) ||
                Encoding.UTF8.GetByteCount(jwtKey) < 32 ||
                string.IsNullOrWhiteSpace(issuer) ||
                string.IsNullOrWhiteSpace(audience))
            {
                return StatusCode(500,
                    "JWT configuration is missing or invalid.");
            }

            int expiryMinutes =
                _configuration.GetValue<int>("Jwt:ExpiryMinutes");

            if (expiryMinutes <= 0)
                expiryMinutes = 60;

            var claims = new[]
            {
                new Claim(
                    ClaimTypes.NameIdentifier,
                    officer.OfficerId.ToString()),

                new Claim(
                    ClaimTypes.Name,
                    officer.FullName),

                new Claim(
                    ClaimTypes.Email,
                    officer.Email),

                new Claim(
                    ClaimTypes.Role,
                    "Officer")
            };

            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(jwtKey));

            var credentials = new SigningCredentials(
                key,
                SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: issuer,
                audience: audience,
                claims: claims,
                expires: DateTime.UtcNow.AddMinutes(expiryMinutes),
                signingCredentials: credentials);

            string generatedToken =
                new JwtSecurityTokenHandler().WriteToken(token);

            return Ok(new
            {
                message = "Login successful.",
                token = generatedToken,
                officer = new
                {
                    officer.OfficerId,
                    officer.FullName,
                    officer.Email,
                    officer.Region
                }
            });
        }
    }
}
