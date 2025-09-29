using Microsoft.AspNetCore.Mvc;
using System.Data;
using Dapper;

[ApiController]
[Route("api/[controller]")]
public class ShippersController : ControllerBase
{
    private readonly IDbConnection _conn;
    public ShippersController(IDbConnection conn)=>_conn=conn;

    [HttpGet]
    public async Task<IActionResult> Get()
    {
        var sql = "SELECT shipperid AS ShipperId, companyname AS CompanyName FROM Sales.Shippers ORDER BY companyname";
        var data = await _conn.QueryAsync(sql);
        return Ok(data);
    }
}
