using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SalesApi.Data;
using SalesApi.Dtos;
using SalesApi.Models;

namespace SalesApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CommercialsController : ControllerBase
{
    private readonly AppDbContext _db;
    public CommercialsController(AppDbContext db) => _db = db;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<CommercialListItemDto>>> GetAll()
    {
        var data = await _db.Commercials
            .AsNoTracking()
            .OrderBy(c => c.LastName)
            .ThenBy(c => c.FirstName)
            .Select(c => new CommercialListItemDto(
                c.Id,
                c.LastName,
                c.FirstName,
                c.Opportunities!.Count()        // Count() côté SQL
            ))
            .ToListAsync();
        return Ok(data);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Commercial>> GetById(int id)
    {
        var entity = await _db.Commercials
            .Include(c => c.Address)
            .Include(c => c.Opportunities)
                .ThenInclude(o => o.Primes)
            .FirstOrDefaultAsync(c => c.Id == id);

        return entity is null ? NotFound() : Ok(entity);
    }

    [HttpPost]
    public async Task<ActionResult<Commercial>> Create([FromBody] CommercialCreateDto dto)
    {
        var entity = new Commercial
        {
            LastName = dto.LastName,
            FirstName = dto.FirstName,
            Email = dto.Email,
            Phone = dto.Phone
        };
        _db.Commercials.Add(entity);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = entity.Id }, entity);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] CommercialUpdateDto dto)
    {
        var entity = await _db.Commercials.FindAsync(id);
        if (entity is null) return NotFound();

        entity.LastName = dto.LastName;
        entity.FirstName = dto.FirstName;
        entity.Email = dto.Email;
        entity.Phone = dto.Phone;

        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var entity = await _db.Commercials.FindAsync(id);
        if (entity is null) return NotFound();

        _db.Commercials.Remove(entity);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
