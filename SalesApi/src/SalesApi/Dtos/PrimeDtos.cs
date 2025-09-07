namespace SalesApi.Dtos;

public record PrimeDto(int Id, decimal Amount, DateOnly AwardDate, int OpportunityId);
public record PrimeCreateDto(decimal Amount, DateOnly AwardDate, int OpportunityId);
public record PrimeUpdateDto(decimal Amount, DateOnly AwardDate);
