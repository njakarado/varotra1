namespace SalesApi.Dtos;

public record CommercialListItemDto(int Id, string LastName, string FirstName, int OpportunitiesCount);
public record CommercialCreateDto(string LastName, string FirstName, string? Email, string? Phone);
public record CommercialUpdateDto(string LastName, string FirstName, string? Email, string? Phone);
