using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SalesApi.Data;
using SalesApi.Dtos;
using SalesApi.Models;

namespace SalesApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OpportunitiesController : ControllerBase
{
    private readonly AppDbContext _db;
    public OpportunitiesController(AppDbContext db) => _db = db;

    [HttpGet("by-commercial/{commercialId:int}")]
    public async Task<ActionResult<IEnumerable<OpportunityDto>>> GetByCommercial(int commercialId)
    {
        var list = await _db.Opportunities
            .Where(o => o.CommercialId == commercialId)
            .Select(o => new OpportunityDto(o.Id, o.Name, o.Amount, o.CommercialId))
            .ToListAsync();
        return Ok(list);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Opportunity>> GetById(int id)
    {
        var entity = await _db.Opportunities
            .Include(o => o.Primes)
            .FirstOrDefaultAsync(o => o.Id == id);

        return entity is null ? NotFound() : Ok(entity);
    }

    [HttpPost]
    public async Task<ActionResult<Opportunity>> Create([FromBody] OpportunityCreateDto dto)
    {
        var entity = new Opportunity
        {
            Name = dto.Name,
            Amount = dto.Amount,
            CommercialId = dto.CommercialId
        };
        _db.Opportunities.Add(entity);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = entity.Id }, entity);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] OpportunityUpdateDto dto)
    {
        var entity = await _db.Opportunities.FindAsync(id);
        if (entity is null) return NotFound();

        entity.Name = dto.Name;
        entity.Amount = dto.Amount;

        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var entity = await _db.Opportunities.FindAsync(id);
        if (entity is null) return NotFound();

        _db.Opportunities.Remove(entity);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
