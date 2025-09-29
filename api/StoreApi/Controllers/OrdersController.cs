using Microsoft.AspNetCore.Mvc;
using System.Data;
using Dapper;

[ApiController]
[Route("api")]
public class OrdersController : ControllerBase
{
    private readonly IDbConnection _conn;
    public OrdersController(IDbConnection conn) => _conn = conn;

    [HttpGet("customers/{custId:int}/orders")]
    public async Task<IActionResult> GetOrdersByCustomer([FromRoute] int custId, [FromQuery] int page=1, [FromQuery] int pageSize=10, [FromQuery] string? sort="orderid", [FromQuery] string? dir="desc")
    {
        var (col, direction) = SortHelper.SanitizeOrdersSort(sort, dir);
        var sql = $@"
SELECT orderid AS OrderId, requireddate AS RequiredDate, shippeddate AS ShippedDate, shipname AS ShipName, shipaddress AS ShipAddress, shipcity AS ShipCity
FROM Sales.Orders WHERE custid=@CustId
ORDER BY {col} {direction}
OFFSET @Skip ROWS FETCH NEXT @Take ROWS ONLY;
SELECT COUNT(1) FROM Sales.Orders WHERE custid=@CustId;";
        using var multi = await _conn.QueryMultipleAsync(sql, new { CustId = custId, Skip = (page-1)*pageSize, Take = pageSize });
        var items = await multi.ReadAsync<OrderRowDto>();
        var total = await multi.ReadFirstAsync<int>();
        return Ok(new { total, items });
    }

    [HttpPost("orders")]
    public async Task<IActionResult> Create([FromBody] NewOrderDto dto)
    {
        var p = new DynamicParameters();
        p.Add("@CustId", dto.CustId);
        p.Add("@EmpId", dto.EmpId);
        p.Add("@ShipperId", dto.ShipperId);
        p.Add("@ShipName", dto.ShipName);
        p.Add("@ShipAddress", dto.ShipAddress);
        p.Add("@ShipCity", dto.ShipCity);
        p.Add("@ShipRegion", dto.ShipRegion);
        p.Add("@ShipPostal", dto.ShipPostalCode);
        p.Add("@ShipCountry", dto.ShipCountry);
        p.Add("@OrderDate", dto.OrderDate);
        p.Add("@RequiredDate", dto.RequiredDate);
        p.Add("@ShippedDate", dto.ShippedDate);
        p.Add("@Freight", dto.Freight);
        p.Add("@ProductId", dto.ProductId);
        p.Add("@UnitPrice", dto.UnitPrice);
        p.Add("@Qty", dto.Qty);
        p.Add("@Discount", dto.Discount);

        var id = await _conn.ExecuteScalarAsync<int>("Sales.AddNewOrderWithDetail", p, commandType: CommandType.StoredProcedure);
        return Created($"/api/orders/{id}", new { orderId = id });
    }
}
