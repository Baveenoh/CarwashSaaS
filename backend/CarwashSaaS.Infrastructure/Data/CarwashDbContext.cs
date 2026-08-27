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

    public DbSet<Customer> Customers => Set<Customer>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Customer>()
            .HasOne(c => c.Tenant)
            .WithMany(t => t.Customers)
            .HasForeignKey(c => c.TenantId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}