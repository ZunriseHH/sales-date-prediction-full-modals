Sales Date Prediction — Full (Controllers + Angular con Modales + D3)

Stack

SQL Server 2022 (Developer) – BD de ejemplo StoreSample

.NET 8 Web API (Controllers + Dapper + EF Core para la vista)

Angular 17 (standalone components, Angular Material, modales)

D3 mini-app estética con zoom, tooltips y stats

Estructura
.
├─ db/
│  ├─ 01_view_CustomersNextOrderPrediction.sql   # ← crea vista con CustId
│  ├─ 02_sp_AddNewOrderWithDetail.sql            # ← SP para crear orden+detalle
│  └─ README.md
├─ api/
│  └─ StoreApi/
│     ├─ Controllers/
│     │  ├─ PredictionsController.cs
│     │  ├─ OrdersController.cs
│     │  ├─ EmployeesController.cs
│     │  ├─ ShippersController.cs
│     │  └─ ProductsController.cs
│     ├─ Models/ (DTOs + helpers)
│     ├─ Program.cs (EF Core + Dapper + CORS + Swagger)
│     └─ appsettings.json (connection string)
├─ web/
│  └─ store-spa/
│     ├─ src/
│     │  ├─ app/
│     │  │  ├─ pages/sales-prediction.component.*           # Home
│     │  │  ├─ components/orders-dialog.component.*         # Modal Órdenes
│     │  │  └─ components/new-order-dialog.component.*      # Modal Nueva Orden
│     │  ├─ app.component.ts (registro de SVG icons locales)
│     │  ├─ index.html (fonts/icons link si se usa)
│     │  ├─ styles.scss (tema + estilos globales)
│     │  └─ main.ts (providers Angular Material, zone.js)
│     ├─ angular.json (builder dev-server y styles)
│     └─ proxy.conf.json
└─ d3/
   └─ index.html  # D3 Fancy Edition

1) Requisitos

Windows 10/11 (dev en local)

SQL Server 2022 Developer + SSMS (o Azure Data Studio)

.NET 8 SDK

Node 18+ y npm 9+

Tip: confirma versiones
dotnet --version | node -v | npm -v

2) Base de Datos

Abre SSMS y conéctate a tu instancia (ej: TOSTADORA-PLUSU).

Verifica la BD de ejemplo: StoreSample.
Si ya la tienes , perfecto.

Ejecuta en orden los scripts de db/:

-- 01: crea/recrea la vista con CustId
:r .\db\01_view_CustomersNextOrderPrediction.sql

-- 02: crea/actualiza el SP para crear orden+detalle
:r .\db\02_sp_AddNewOrderWithDetail.sql


Smoke test (opcional):

USE StoreSample;
SELECT TOP 5 * FROM Sales.CustomersNextOrderPrediction; -- Debe tener 'CustId'

DECLARE @od DATETIME=GETDATE(), @rd DATETIME=DATEADD(DAY,5,GETDATE());
EXEC Sales.AddNewOrderWithDetail
  @CustId=1,@EmpId=1,@ShipperId=1,
  @ShipName=N'Contoso Ltd',@ShipAddress=N'Av Siempre Viva 123',@ShipCity=N'Bogotá',
  @ShipRegion=NULL,@ShipPostal=NULL,@ShipCountry=N'Colombia',
  @OrderDate=@od,@RequiredDate=@rd,@ShippedDate=NULL,@Freight=0,
  @ProductId=1,@UnitPrice=NULL,@Qty=2,@Discount=0;

3) API (.NET 8)
cd api/StoreApi
dotnet restore
dotnet run


Swagger: https://localhost:5001/swagger
 (o http://localhost:5000/swagger
)

Revisa appsettings.json si tu servidor no es localhost:

"ConnectionStrings": {
  "StoreSample": "Server=TOSTADORA-PLUSU;Database=StoreSample;Trusted_Connection=True;TrustServerCertificate=True"
}


Endpoints clave

GET /api/predictions?search=&page=1&pageSize=10&sort=CustomerName&dir=asc

GET /api/customers/{custId}/orders?page=1&pageSize=10

GET /api/employees | GET /api/shippers | GET /api/products

POST /api/orders (body con datos del form → ejecuta SP)

4) Frontend (Angular 17)
cd web/store-spa
npm i
npm start


Dev server: http://localhost:4200

Proxy a API: proxy.conf.json

HTTPS 5001:

{ "/api": { "target": "https://localhost:5001", "secure": false, "changeOrigin": true } }


HTTP 5000:

{ "/api": { "target": "http://localhost:5000", "secure": false, "changeOrigin": true } }


Notas Angular

main.ts importa zone.js.

Íconos Material: usamos SVG locales registrados en app.component.ts.

Paginación server-side con MatPaginator.

Modales accesibles (foco inicial y restoreFocus).

5) App D3 (opcional, independiente)

Abre d3/index.html en el navegador (doble clic).

Botones: Ejemplo, Aleatorio, Ordenar, Reset zoom

Soporta drag-zoom/pan, tooltips, stats al vuelo, tema claro/oscuro.

Si quieres integrarla a Angular, se puede montar como ruta /charts y servir el mismo HTML con un wrapper de componente.

6) Validación funcional (lo que pide el PDF)

Predicciones

Abre la home → realiza búsqueda.

Debe llamar GET /api/predictions y mostrar tabla paginada.

Ver órdenes (modal)

Clic VIEW ORDERS en una fila → abre modal

Debe llamar GET /api/customers/{id}/orders y listar.

Nueva orden (modal)

Clic NEW ORDER → carga combos: /api/employees, /api/shippers, /api/products.

Completa form y Crear → POST /api/orders → el SP inserta orden+detalle.

Cierra con éxito y puedes refrescar predicciones si quieres.

D3

Abre d3/index.html, carga Ejemplo, prueba Aleatorio, Ordenar, Zoom.

7) Troubleshooting (los greatest hits que vi)

Pantalla en blanco + NG0908 (Zone.js)
→ Agrega import 'zone.js'; en src/main.ts.

“Could not find … dev-server builder”
→ npm i -D @angular-devkit/build-angular@17 @angular/cli@17 @angular/compiler-cli@17 typescript@5.3.3
→ angular.json:

"serve": { "builder": "@angular-devkit/build-angular:dev-server", "options": { "buildTarget": "store-spa:build" } }


Workspace extension with invalid name (defaultProject)
→ Quita defaultProject de angular.json.

Íconos Material aparecen como texto (“assi”, “cl”)
→ Usa SVG locales registrados en app.component.ts y en templates mat-icon svgIcon="...".

500 en /api/predictions
→ Re-crear la vista con CustId (script 01_*.sql).
→ Verificar appsettings.json → servidor y BD correctos.
→ Abrir Swagger y probar endpoints directo.

Proxy
→ proxy.conf.json debe apuntar a 5000 (http) o 5001 (https) según corra tu API.

Warning ARIA (aria-hidden/focus)
→ En modales usa cdkFocusInitial + autoFocus: true, restoreFocus: true.



Martin Rivera