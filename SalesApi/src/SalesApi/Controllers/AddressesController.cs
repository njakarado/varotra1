using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SalesApi.Data;
using SalesApi.Dtos;
using SalesApi.Models;

namespace SalesApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AddressesController : ControllerBase
{
    private readonly AppDbContext _db;
    public AddressesController(AppDbContext db) => _db = db;

    [HttpGet("{commercialId:int}")]
    public async Task<ActionResult<Address>> GetByCommercialId(int commercialId)
    {
        var addr = await _db.Addresses.FirstOrDefaultAsync(a => a.CommercialId == commercialId);
        return addr is null ? NotFound() : Ok(addr);
    }

    [HttpPost]
    public async Task<ActionResult<Address>> Create([FromBody] AddressCreateDto dto)
    {
        var exists = await _db.Addresses.AnyAsync(a => a.CommercialId == dto.CommercialId);
        if (exists) return Conflict("Address already exists for this commercial.");

        var addr = new Address
        {
            Street1 = dto.Street1,
            Street2 = dto.Street2,
            ZipCode = dto.ZipCode,
            City = dto.City,
            Country = dto.Country,
            CommercialId = dto.CommercialId
        };
        _db.Addresses.Add(addr);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetByCommercialId), new { commercialId = addr.CommercialId }, addr);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] AddressUpdateDto dto)
    {
        var addr = await _db.Addresses.FindAsync(id);
        if (addr is null) return NotFound();

        addr.Street1 = dto.Street1;
        addr.Street2 = dto.Street2;
        addr.ZipCode = dto.ZipCode;
        addr.City = dto.City;
        addr.Country = dto.Country;

        await _db.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var addr = await _db.Addresses.FindAsync(id);
        if (addr is null) return NotFound();

        _db.Addresses.Remove(addr);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}
