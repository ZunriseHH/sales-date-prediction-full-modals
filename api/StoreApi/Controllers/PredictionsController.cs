using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[Route("api/[controller]")]
public class PredictionsController : ControllerBase
{
    private readonly StoreSampleContext _db;
    public PredictionsController(StoreSampleContext db) => _db = db;

    [HttpGet]
    public async Task<IActionResult> Get([FromQuery] string? search, [FromQuery] int page=1, [FromQuery] int pageSize=10, [FromQuery] string? sort="CustomerName", [FromQuery] string? dir="asc")
    {
        var q = _db.CustomerPredictions.AsQueryable();
        if (!string.IsNullOrWhiteSpace(search))
            q = q.Where(p => p.CustomerName.Contains(search));

        bool desc = string.Equals(dir, "desc", StringComparison.OrdinalIgnoreCase);
        q = (sort ?? "").ToLower() switch
        {
            "lastorderdate" => (desc ? q.OrderByDescending(x => x.LastOrderDate) : q.OrderBy(x => x.LastOrderDate)),
            "nextpredictedorder" => (desc ? q.OrderByDescending(x => x.NextPredictedOrder) : q.OrderBy(x => x.NextPredictedOrder)),
            _ => (desc ? q.OrderByDescending(x => x.CustomerName) : q.OrderBy(x => x.CustomerName))
        };

        var total = await q.CountAsync();
        var items = await q.Skip((page-1)*pageSize).Take(pageSize).ToListAsync();
        return Ok(new { total, items });
    }
}
