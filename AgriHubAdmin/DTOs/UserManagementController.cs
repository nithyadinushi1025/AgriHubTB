
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using AgriHubAdmin.Data;
using AgriHubAdmin.Models;
using AgriHubAdmin.DTOs;

namespace AgriHubAdmin.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserManagementController : ControllerBase
    {
        private readonly AdminDbContext _context;

        public UserManagementController(AdminDbContext context)
        {
            _context = context;
        }

        // GET: api/UserManagement
        [HttpGet]
        public async Task<IActionResult> GetAllUsers()
        {
            var users = await _context.AdminUsers.ToListAsync();

            return Ok(users);
        }

        // GET: api/UserManagement/5
        [HttpGet("{id}")]
        public async Task<IActionResult> GetUserById(int id)
        {
            var user = await _context.AdminUsers.FindAsync(id);

            if (user == null)
            {
                return NotFound(new { message = "User not found." });
            }

            return Ok(user);
        }

        // POST: api/UserManagement
        [HttpPost]
        public async Task<IActionResult> CreateUser(CreateUserDto dto)
        {
            var emailExists = await _context.AdminUsers
                .AnyAsync(u => u.Email == dto.Email);

            if (emailExists)
            {
                return BadRequest(new { message = "Email already exists." });
            }

            var user = new AdminUser
            {
                FullName = dto.FullName,
                Email = dto.Email,
                Role = dto.Role,
                Status = "Active",
                CreatedAt = DateTime.UtcNow
            };

            _context.AdminUsers.Add(user);

            await _context.SaveChangesAsync();

            return CreatedAtAction(
                nameof(GetUserById),
                new { id = user.Id },
                user
            );
        }

        // PUT: api/UserManagement/5
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateUser(
            int id,
            UpdateUserDto dto)
        {
            var user = await _context.AdminUsers.FindAsync(id);

            if (user == null)
            {
                return NotFound(new { message = "User not found." });
            }

            var emailExists = await _context.AdminUsers
                .AnyAsync(u => u.Email == dto.Email && u.Id != id);

            if (emailExists)
            {
                return BadRequest(new { message = "Email already exists." });
            }

            user.FullName = dto.FullName;
            user.Email = dto.Email;
            user.Role = dto.Role;
            user.Status = dto.Status;

            await _context.SaveChangesAsync();

            return Ok(new { message = "User updated successfully." });
        }

        // PATCH: api/UserManagement/5/deactivate
        [HttpPatch("{id}/deactivate")]
        public async Task<IActionResult> DeactivateUser(int id)
        {
            var user = await _context.AdminUsers.FindAsync(id);

            if (user == null)
            {
                return NotFound(new { message = "User not found." });
            }

            user.Status = "Inactive";

            await _context.SaveChangesAsync();

            return Ok(new { message = "User deactivated successfully." });
        }

        // PATCH: api/UserManagement/5/activate
        [HttpPatch("{id}/activate")]
        public async Task<IActionResult> ActivateUser(int id)
        {
            var user = await _context.AdminUsers.FindAsync(id);

            if (user == null)
            {
                return NotFound(new { message = "User not found." });
            }

            user.Status = "Active";

            await _context.SaveChangesAsync();

            return Ok(new { message = "User activated successfully." });
        }

        // DELETE: api/UserManagement/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteUser(int id)
        {
            var user = await _context.AdminUsers.FindAsync(id);

            if (user == null)
            {
                return NotFound(new { message = "User not found." });
            }

            _context.AdminUsers.Remove(user);

            await _context.SaveChangesAsync();

            return Ok(new { message = "User deleted successfully." });
        }
    }
}
