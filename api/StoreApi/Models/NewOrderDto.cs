public record NewOrderDto(
    int CustId, int EmpId, int ShipperId,
    string ShipName, string ShipAddress, string ShipCity, string? ShipRegion, string? ShipPostalCode, string ShipCountry,
    DateTime OrderDate, DateTime RequiredDate, DateTime? ShippedDate, decimal Freight,
    int ProductId, decimal? UnitPrice, short Qty, decimal Discount);
