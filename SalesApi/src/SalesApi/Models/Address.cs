namespace SalesApi.Models;

public class Address
{
    public int Id { get; set; }
    public string Street1 { get; set; } = default!;
    public string? Street2 { get; set; }
    public string ZipCode { get; set; } = default!;
    public string City { get; set; } = default!;
    public string Country { get; set; } = "FR";

    public int CommercialId { get; set; }
    public Commercial Commercial { get; set; } = default!;
}
