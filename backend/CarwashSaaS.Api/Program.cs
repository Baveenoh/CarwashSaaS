using CarwashSaaS.Domain.Entities;
using CarwashSaaS.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Database
builder.Services.AddDbContext<CarwashDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection")));

// OpenAPI
builder.Services.AddOpenApi();
builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseCors("Frontend");

// Create Tenant
app.MapPost("/api/tenants", async (
    Tenant tenant,
    CarwashDbContext db) =>
{
    tenant.Id = Guid.NewGuid();
    tenant.CreatedAt = DateTime.UtcNow;

    db.Tenants.Add(tenant);
    await db.SaveChangesAsync();

    return Results.Created($"/api/tenants/{tenant.Id}", tenant);
});
// Get all Tenants
app.MapGet("/api/tenants", async (CarwashDbContext db) =>
{
    var tenants = await db.Tenants
        .OrderBy(t => t.Name)
        .ToListAsync();

    return Results.Ok(tenants);
});
// Get Tenant by ID
app.MapGet("/api/tenants/{id:guid}", async (
    Guid id,
    CarwashDbContext db) =>
{
    var tenant = await db.Tenants.FindAsync(id);

    if (tenant is null)
    {
        return Results.NotFound();
    }

    return Results.Ok(tenant);
});
app.Run();