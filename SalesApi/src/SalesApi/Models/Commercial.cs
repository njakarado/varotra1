namespace SalesApi.Models;

public class Commercial
{
    public int Id { get; set; }
    public string LastName { get; set; } = default!;
    public string FirstName { get; set; } = default!;
    public string? Email { get; set; }
    public string? Phone { get; set; }

    public Address? Address { get; set; }
    public ICollection<Opportunity>? Opportunities { get; set; } = new List<Opportunity>();
}
