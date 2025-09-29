using Microsoft.AspNetCore.Mvc;
using System.Data;
using Dapper;

[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{
    private readonly IDbConnection _conn;
    public ProductsController(IDbConnection conn)=>_conn=conn;

    [HttpGet]
    public async Task<IActionResult> Get()
    {
        var sql = "SELECT productid AS ProductId, productname AS ProductName FROM Production.Products ORDER BY productname";
        var data = await _conn.QueryAsync(sql);
        return Ok(data);
    }
}
