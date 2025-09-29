using Microsoft.AspNetCore.Mvc;
using System.Data;
using Dapper;

[ApiController]
[Route("api/[controller]")]
public class EmployeesController : ControllerBase
{
    private readonly IDbConnection _conn;
    public EmployeesController(IDbConnection conn)=>_conn=conn;

    [HttpGet]
    public async Task<IActionResult> Get()
    {
        var sql = "SELECT empid AS EmpId, (firstname + ' ' + lastname) AS FullName FROM HR.Employees ORDER BY lastname, firstname";
        var data = await _conn.QueryAsync(sql);
        return Ok(data);
    }
}
