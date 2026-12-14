
using AgriHubTB.Data;
using AgriHubTB.DTOs;
using AgriHubTB.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace AgriHubTB.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly UserManager<ApplicationUser> _userManager;
    private readonly SignInManager<ApplicationUser> _signInManager;
    private readonly FarmerDbContext _context;
    private readonly IConfiguration _configuration;

    public AuthController(
        UserManager<ApplicationUser> userManager,
        SignInManager<ApplicationUser> signInManager,
        FarmerDbContext context,
        IConfiguration configuration)
    {
        _userManager = userManager;
        _signInManager = signInManager;
        _context = context;
        _configuration = configuration;
    }

    // FARMER REGISTRATION
    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterFarmerDto dto)
    {
        if (await _userManager.FindByEmailAsync(dto.Email) != null ||
            await _context.Farmers.AnyAsync(f => f.Email == dto.Email) ||
            await _context.Suppliers.AnyAsync(s => s.Email == dto.Email))
        {
            return Conflict(new { message = "Email is already registered." });
        }

        await using var transaction =
            await _context.Database.BeginTransactionAsync();

        var user = new ApplicationUser
        {
            UserName = dto.Email,
            Email = dto.Email,
            PhoneNumber = dto.PhoneNumber
        };

        var result = await _userManager.CreateAsync(user, dto.Password);

        if (!result.Succeeded)
        {
            await transaction.RollbackAsync();

            return BadRequest(new
            {
                message = "Registration failed.",
                errors = result.Errors.Select(e => e.Description)
            });
        }

        var farmer = new Farmer
        {
            AuthUserId = user.Id,
            FullName = dto.FullName,
            Email = dto.Email,
            PhoneNumber = dto.PhoneNumber,
            Location = dto.Location
        };

        _context.Farmers.Add(farmer);
        await _context.SaveChangesAsync();
        await transaction.CommitAsync();

        return Ok(new
        {
            message = "Farmer registered successfully.",
            userType = "Farmer",
            farmerId = farmer.Id,
            fullName = farmer.FullName,
            email = farmer.Email
        });
    }

    // SUPPLIER REGISTRATION
    [HttpPost("register-supplier")]
    public async Task<IActionResult> RegisterSupplier(RegisterSupplierDto dto)
    {
        if (await _userManager.FindByEmailAsync(dto.Email) != null ||
            await _context.Farmers.AnyAsync(f => f.Email == dto.Email) ||
            await _context.Suppliers.AnyAsync(s => s.Email == dto.Email))
        {
            return Conflict(new { message = "Email is already registered." });
        }

        await using var transaction =
            await _context.Database.BeginTransactionAsync();

        var user = new ApplicationUser
        {
            UserName = dto.Email,
            Email = dto.Email,
            PhoneNumber = dto.PhoneNumber
        };

        var result = await _userManager.CreateAsync(user, dto.Password);

        if (!result.Succeeded)
        {
            await transaction.RollbackAsync();

            return BadRequest(new
            {
                message = "Supplier registration failed.",
                errors = result.Errors.Select(e => e.Description)
            });
        }

        var supplier = new Supplier
        {
            AuthUserId = user.Id,
            BusinessName = dto.BusinessName,
            ContactPerson = dto.ContactPerson,
            Email = dto.Email,
            PhoneNumber = dto.PhoneNumber,
            Location = dto.Location,
            BusinessType = dto.BusinessType,
            Description = dto.Description
        };

        _context.Suppliers.Add(supplier);
        await _context.SaveChangesAsync();
        await transaction.CommitAsync();

        return Ok(new
        {
            message = "Supplier registered successfully.",
            userType = "Supplier",
            supplierId = supplier.Id,
            businessName = supplier.BusinessName,
            contactPerson = supplier.ContactPerson,
            email = supplier.Email
        });
    }

    // DATABASE-BASED LOGIN WITH ROLE VERIFICATION
    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginDto dto)
    {
        var user = await _userManager.FindByEmailAsync(dto.Email);

        if (user == null)
        {
            return Unauthorized(new
            {
                message = "Invalid email or password."
            });
        }

        var passwordResult = await _signInManager.CheckPasswordSignInAsync(
            user,
            dto.Password,
            lockoutOnFailure: true
        );

        if (!passwordResult.Succeeded)
        {
            return Unauthorized(new
            {
                message = "Invalid email or password."
            });
        }

        var farmer = await _context.Farmers
            .FirstOrDefaultAsync(f => f.AuthUserId == user.Id);

        var supplier = await _context.Suppliers
            .FirstOrDefaultAsync(s => s.AuthUserId == user.Id);

        if (farmer != null && supplier != null)
        {
            return Unauthorized(new
            {
                message = "Account configuration is invalid. Please contact the administrator."
            });
        }

        if (farmer == null && supplier == null)
        {
            return Unauthorized(new
            {
                message = "No active platform profile is linked to this account."
            });
        }

        // Determine the actual role from the database.
        string actualRole = farmer != null ? "Farmer" : "Supplier";

        // Compare the selected role with the account's actual role.
        if (!string.Equals(
            dto.Role,
            actualRole,
            StringComparison.OrdinalIgnoreCase))
        {
            return StatusCode(StatusCodes.Status403Forbidden, new
            {
                message = $"Access Denied! This account is registered as {actualRole}."
            });
        }

        string displayName = farmer?.FullName
            ?? supplier!.ContactPerson;

        var jwtKey = _configuration["Jwt:Key"];

        if (string.IsNullOrWhiteSpace(jwtKey))
        {
            return StatusCode(500, new
            {
                message = "Authentication configuration is unavailable."
            });
        }

        var key = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(jwtKey)
        );

        var credentials = new SigningCredentials(
            key,
            SecurityAlgorithms.HmacSha256
        );

        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, user.Id),
            new Claim(ClaimTypes.Name, displayName),
            new Claim(ClaimTypes.Email, user.Email!),
            new Claim(ClaimTypes.Role, actualRole)
        };

        var token = new JwtSecurityToken(
            issuer: _configuration["Jwt:Issuer"],
            audience: _configuration["Jwt:Audience"],
            claims: claims,
            expires: DateTime.UtcNow.AddMinutes(
                Convert.ToDouble(
                    _configuration["Jwt:ExpiresInMinutes"] ?? "60"
                )
            ),
            signingCredentials: credentials
        );

        return Ok(new
        {
            message = "Login successful.",
            token = new JwtSecurityTokenHandler().WriteToken(token),
            userType = actualRole,
            farmerId = farmer?.Id,
            supplierId = supplier?.Id,
            fullName = displayName,
            businessName = supplier?.BusinessName,
            email = user.Email
        });
    }
}
