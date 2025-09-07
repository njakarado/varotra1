namespace SalesApi.Dtos;

public record AddressDto(int Id, string Street1, string? Street2, string ZipCode, string City, string Country, int CommercialId);
public record AddressCreateDto(string Street1, string? Street2, string ZipCode, string City, string Country, int CommercialId);
public record AddressUpdateDto(string Street1, string? Street2, string ZipCode, string City, string Country);
