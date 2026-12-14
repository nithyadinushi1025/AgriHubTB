using Microsoft.EntityFrameworkCore;
using AgriHubTB.Data;
using Scalar.AspNetCore;

var builder = WebApplication.CreateBuilder(args);

// Register controllers
builder.Services.AddControllers();

// Connect to SQL Server
builder.Services.AddDbContext<AgriConnectDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection")
    )
);

// Register OpenAPI
builder.Services.AddOpenApi();

var app = builder.Build();

// Configure Scalar and OpenAPI
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();