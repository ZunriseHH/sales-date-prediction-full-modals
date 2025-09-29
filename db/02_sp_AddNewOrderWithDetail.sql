USE StoreSample;
GO
CREATE OR ALTER PROCEDURE Sales.AddNewOrderWithDetail
  @CustId       INT,
  @EmpId        INT,
  @ShipperId    INT,
  @ShipName     NVARCHAR(40),
  @ShipAddress  NVARCHAR(60),
  @ShipCity     NVARCHAR(15),
  @ShipRegion   NVARCHAR(15) = NULL,
  @ShipPostal   NVARCHAR(10) = NULL,
  @ShipCountry  NVARCHAR(15),
  @OrderDate    DATETIME,
  @RequiredDate DATETIME,
  @ShippedDate  DATETIME = NULL,
  @Freight      MONEY = 0,
  @ProductId    INT,
  @UnitPrice    MONEY = NULL,
  @Qty          SMALLINT,
  @Discount     NUMERIC(4,3) = 0
AS
BEGIN
  SET NOCOUNT ON;
  SET XACT_ABORT ON;

  IF NOT EXISTS (SELECT 1 FROM Sales.Customers WHERE custid=@CustId) THROW 50001, 'Customer not found', 1;
  IF NOT EXISTS (SELECT 1 FROM HR.Employees WHERE empid=@EmpId) THROW 50002, 'Employee not found', 1;
  IF NOT EXISTS (SELECT 1 FROM Sales.Shippers WHERE shipperid=@ShipperId) THROW 50003, 'Shipper not found', 1;
  IF NOT EXISTS (SELECT 1 FROM Production.Products WHERE productid=@ProductId) THROW 50004, 'Product not found', 1;

  IF @UnitPrice IS NULL
    SELECT @UnitPrice = unitprice FROM Production.Products WHERE productid=@ProductId;

  BEGIN TRAN;

  INSERT INTO Sales.Orders
  (
    custid, empid, orderdate, requireddate, shippeddate,
    shipperid, freight, shipname, shipaddress, shipcity,
    shipregion, shippostalcode, shipcountry
  )
  VALUES
  (
    @CustId, @EmpId, @OrderDate, @RequiredDate, @ShippedDate,
    @ShipperId, @Freight, @ShipName, @ShipAddress, @ShipCity,
    @ShipRegion, @ShipPostal, @ShipCountry
  );

  DECLARE @NewOrderId INT = SCOPE_IDENTITY();

  INSERT INTO Sales.OrderDetails (orderid, productid, unitprice, qty, discount)
  VALUES (@NewOrderId, @ProductId, @UnitPrice, @Qty, @Discount);

  COMMIT;
  SELECT @NewOrderId AS orderid;
END
GO
