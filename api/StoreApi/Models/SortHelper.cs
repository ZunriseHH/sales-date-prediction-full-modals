public static class SortHelper
{
    public static (string Col, string Dir) SanitizeOrdersSort(string? col, string? dir)
    {
        string safeCol = (col ?? "orderid").ToLower() switch
        {
            "requireddate" => "requireddate",
            "shippeddate" => "shippeddate",
            "shipname" => "shipname",
            "shipcity" => "shipcity",
            _ => "orderid"
        };
        string safeDir = string.Equals(dir, "asc", System.StringComparison.OrdinalIgnoreCase) ? "ASC" : "DESC";
        return (safeCol, safeDir);
    }
}
