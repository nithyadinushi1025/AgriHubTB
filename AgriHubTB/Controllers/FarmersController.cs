
using AgriHubTB.Data;
using AgriHubTB.DTOs;
using AgriHubTB.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace AgriHubTB.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class FarmersController : ControllerBase
{
    private readonly FarmerDbContext _context;

    public FarmersController(FarmerDbContext context)
    {
        _context = context;
    }

    // Verify that the logged-in user owns this farmer account
    private async Task<bool> OwnsFarmerAsync(int farmerId)
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (string.IsNullOrEmpty(userId))
            return false;

        return await _context.Farmers.AnyAsync(f =>
            f.Id == farmerId &&
            f.AuthUserId == userId);
    }

    // GET: api/farmers
    // Admin only
    [HttpGet]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetFarmers()
    {
        var farmers = await _context.Farmers
            .Select(f => new
            {
                f.Id,
                f.FullName,
                f.Email,
                f.PhoneNumber,
                f.Location,
                f.CreatedAt
            })
            .ToListAsync();

        return Ok(farmers);
    }

    // GET: api/farmers/1
    // Retrieve own profile
    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetFarmer(int id)
    {
        var farmer = await _context.Farmers
            .FirstOrDefaultAsync(f => f.Id == id);

        if (farmer == null)
        {
            return NotFound(new
            {
                message = "Farmer not found."
            });
        }

        if (!await OwnsFarmerAsync(id))
            return Forbid();

        return Ok(new
        {
            farmer.Id,
            farmer.FullName,
            farmer.Email,
            farmer.PhoneNumber,
            farmer.Location,
            farmer.CreatedAt
        });
    }

    // POST: api/farmers
    // Admin only - normal farmer registration uses AuthController
    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> CreateFarmer(CreateFarmerDto dto)
    {
        var emailExists = await _context.Farmers
            .AnyAsync(f => f.Email == dto.Email);

        if (emailExists)
        {
            return Conflict(new
            {
                message = "A farmer with this email already exists."
            });
        }

        if (!string.IsNullOrWhiteSpace(dto.AuthUserId))
        {
            var authUserExists = await _context.Farmers
                .AnyAsync(f => f.AuthUserId == dto.AuthUserId);

            if (authUserExists)
            {
                return Conflict(new
                {
                    message = "A farmer profile already exists for this authentication user."
                });
            }
        }

        var farmer = new Farmer
        {
            FullName = dto.FullName,
            Email = dto.Email,
            PhoneNumber = dto.PhoneNumber,
            Location = dto.Location,
            AuthUserId = dto.AuthUserId
        };

        _context.Farmers.Add(farmer);
        await _context.SaveChangesAsync();

        return CreatedAtAction(
            nameof(GetFarmer),
            new { id = farmer.Id },
            new
            {
                farmer.Id,
                farmer.FullName,
                farmer.Email,
                farmer.PhoneNumber,
                farmer.Location,
                farmer.CreatedAt
            });
    }

    // PUT: api/farmers/1
    // Update own profile
    [HttpPut("{id:int}")]
    public async Task<IActionResult> UpdateFarmer(
        int id,
        UpdateFarmerDto dto)
    {
        var farmer = await _context.Farmers.FindAsync(id);

        if (farmer == null)
        {
            return NotFound(new
            {
                message = "Farmer not found."
            });
        }

        if (!await OwnsFarmerAsync(id))
            return Forbid();

        var emailExists = await _context.Farmers
            .AnyAsync(f => f.Email == dto.Email && f.Id != id);

        if (emailExists)
        {
            return Conflict(new
            {
                message = "Another farmer already uses this email."
            });
        }

        farmer.FullName = dto.FullName;
        farmer.Email = dto.Email;
        farmer.PhoneNumber = dto.PhoneNumber;
        farmer.Location = dto.Location;

        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Farmer profile updated successfully.",
            farmer.Id,
            farmer.FullName,
            farmer.Email,
            farmer.PhoneNumber,
            farmer.Location,
            farmer.CreatedAt
        });
    }

    // DELETE: api/farmers/1
    // Admin only
    [HttpDelete("{id:int}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeleteFarmer(int id)
    {
        var farmer = await _context.Farmers.FindAsync(id);

        if (farmer == null)
        {
            return NotFound(new
            {
                message = "Farmer not found."
            });
        }

        _context.Farmers.Remove(farmer);
        await _context.SaveChangesAsync();

        return Ok(new
        {
            message = "Farmer deleted successfully."
        });
    }

    // GET: api/farmers/1/dashboard
    // Retrieve own dashboard
    [HttpGet("{id:int}/dashboard")]
    public async Task<IActionResult> GetFarmerDashboard(int id)
    {
        var farmer = await _context.Farmers
            .FirstOrDefaultAsync(f => f.Id == id);

        if (farmer == null)
        {
            return NotFound(new
            {
                message = "Farmer not found."
            });
        }

        if (!await OwnsFarmerAsync(id))
            return Forbid();

        var requests = _context.SupplyRequests
            .Where(r => r.FarmerId == id);

        var totalRequests = await requests.CountAsync();

        var pendingRequests = await requests
            .CountAsync(r => r.Status == "Pending");

        var approvedRequests = await requests
            .CountAsync(r => r.Status == "Approved");

        var rejectedRequests = await requests
            .CountAsync(r => r.Status == "Rejected");

        var completedRequests = await requests
            .CountAsync(r => r.Status == "Completed");

        return Ok(new
        {
            farmer = new
            {
                farmer.Id,
                farmer.FullName,
                farmer.Email,
                farmer.PhoneNumber,
                farmer.Location
            },

            supplyRequestSummary = new
            {
                totalRequests,
                pendingRequests,
                approvedRequests,
                rejectedRequests,
                completedRequests
            }
        });
    }
}
