using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SalesApi.Data;
using SalesApi.Dtos;
using SalesApi.Models;

namespace SalesApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PrimesController : ControllerBase
{
    private readonly AppDbContext _db;
    public PrimesController(AppDbContext db) => _db = db;

    [HttpGet("by-opportunity/{opportunityId:int}")]
    public async Task<ActionResult<IEnumerable<PrimeDto>>> GetByOpportunity(int opportunityId)
    {
        var list = await _db.Primes
            .Where(p => p.OpportunityId == opportunityId)
            .Select(p => new PrimeDto(p.Id, p.Amount, p.AwardDate, p.OpportunityId))
            .ToListAsync();
        return Ok(list);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Prime>> GetById(int id)
    {
        var entity = await _db.Primes.FindAsync(id);
        return entity is null ? NotFound() : Ok(entity);
    }

    [HttpPost]
    public async Task<ActionResult<Prime>> Create([FromBody] PrimeCreateDto dto)
    {
        var entity = new Prime
        {
            Amount = dto.Amount,
            AwardDate = dto.AwardDate,
            OpportunityId = dto.OpportunityId
        };
        _db.Primes.Add(entity);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = entity.Id }, entity);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] PrimeUpdateDto dto)
    {
        var entity = await _db.Primes.FindAsync(id);
        if (entity is null) return NotFound();

        entity.Amount = dto.Amount;
        entity.AwardDate = dto.AwardDate;

        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var entity = await _db.Primes.FindAsync(id);
        if (entity is null) return NotFound();

        _db.Primes.Remove(entity);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
