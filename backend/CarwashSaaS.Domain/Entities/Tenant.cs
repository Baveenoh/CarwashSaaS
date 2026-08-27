namespace CarwashSaaS.Domain.Entities;

public class Tenant
{
    public Guid Id { get; set; }

    public string Name { get; set; } = string.Empty;

    public string? ContactEmail { get; set; }

    public DateTime CreatedAt { get; set; }

    public ICollection<Customer> Customers { get; set; } = new List<Customer>();
}
