namespace SalesApi.Dtos;

public record OpportunityDto(int Id, string Name, decimal Amount, int CommercialId);
public record OpportunityCreateDto(string Name, decimal Amount, int CommercialId);
public record OpportunityUpdateDto(string Name, decimal Amount);
