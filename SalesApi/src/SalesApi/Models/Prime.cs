namespace SalesApi.Models;

public class Prime
{
    public int Id { get; set; }
    public decimal Amount { get; set; }
    public DateOnly AwardDate { get; set; } = DateOnly.FromDateTime(DateTime.UtcNow);

    public int OpportunityId { get; set; }
    public Opportunity Opportunity { get; set; } = default!;
}
