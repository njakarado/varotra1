namespace SalesApi.Models;

public class Opportunity
{
    public int Id { get; set; }
    public string Name { get; set; } = default!;
    public decimal Amount { get; set; }

    public int CommercialId { get; set; }
    public Commercial Commercial { get; set; } = default!;

    public ICollection<Prime> Primes { get; set; } = new List<Prime>();
}
