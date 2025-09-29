public record OrderRowDto(
    int OrderId, DateTime? RequiredDate, DateTime? ShippedDate,
    string ShipName, string ShipAddress, string ShipCity);
