USE StoreSample;
GO

IF OBJECT_ID('Sales.CustomersNextOrderPrediction','V') IS NOT NULL
  DROP VIEW Sales.CustomersNextOrderPrediction;
GO

CREATE VIEW Sales.CustomersNextOrderPrediction AS
WITH O AS (
  SELECT
    o.custid,
    o.orderid,
    o.orderdate,
    LAG(o.orderdate) OVER (PARTITION BY o.custid ORDER BY o.orderdate) AS prev_orderdate
  FROM Sales.Orders AS o
  WHERE o.custid IS NOT NULL
),
Gaps AS (
  SELECT
    custid,
    DATEDIFF(DAY, prev_orderdate, orderdate) AS gap_days
  FROM O
  WHERE prev_orderdate IS NOT NULL
),
Agg AS (
  SELECT
    c.custid,
    c.companyname      AS [Customer Name],
    MAX(o.orderdate)   AS [Last Order Date],
    AVG(CAST(g.gap_days AS DECIMAL(10,2))) AS avg_gap_days
  FROM Sales.Customers AS c
  LEFT JOIN Sales.Orders AS o ON o.custid = c.custid
  LEFT JOIN Gaps AS g        ON g.custid = c.custid
  GROUP BY c.custid, c.companyname
)
SELECT
  custid AS CustId,                 -- 👈 ESTA COLUMNA ES CLAVE
  [Customer Name],
  [Last Order Date],
  CASE
    WHEN avg_gap_days IS NOT NULL AND [Last Order Date] IS NOT NULL
      THEN DATEADD(DAY, CAST(ROUND(avg_gap_days,0) AS INT), [Last Order Date])
    ELSE NULL
  END AS [Next Predicted Order]
FROM Agg;
GO
