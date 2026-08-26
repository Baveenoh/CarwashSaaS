using CarwashSaaS.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace CarwashSaaS.Infrastructure.Data;

public class CarwashDbContext : DbContext
{
    public CarwashDbContext(DbContextOptions<CarwashDbContext> options)
        : base(options)
    {
    }

    public DbSet<Tenant> Tenants => Set<Tenant>();
}