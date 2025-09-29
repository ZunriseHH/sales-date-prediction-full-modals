# DB Scripts

Run these scripts on **StoreSample** in this order:

1. `01_view_CustomersNextOrderPrediction.sql` (now returns `CustId` so the UI can open Orders for that customer)
2. `02_sp_AddNewOrderWithDetail.sql`

Smoke test:
```sql
USE StoreSample;
SELECT TOP 5 * FROM Sales.CustomersNextOrderPrediction;

DECLARE @od DATETIME=GETDATE(), @rd DATETIME=DATEADD(DAY,5,GETDATE());
EXEC Sales.AddNewOrderWithDetail
  @CustId=1,@EmpId=1,@ShipperId=1,
  @ShipName=N'Contoso Ltd',@ShipAddress=N'Av Siempre Viva 123',@ShipCity=N'Bogotá',
  @ShipRegion=NULL,@ShipPostal=NULL,@ShipCountry=N'Colombia',
  @OrderDate=@od,@RequiredDate=@rd,@ShippedDate=NULL,@Freight=0,
  @ProductId=1,@UnitPrice=NULL,@Qty=2,@Discount=0;
```
