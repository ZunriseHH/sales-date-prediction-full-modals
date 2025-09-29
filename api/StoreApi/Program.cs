using System.Data;
using System.Data.SqlClient;
using Dapper;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var connStr = builder.Configuration.GetConnectionString("StoreSample")
    ?? "Server=localhost;Database=StoreSample;Trusted_Connection=True;TrustServerCertificate=True";
builder.Services.AddDbContext<StoreSampleContext>(opt => opt.UseSqlServer(connStr));
builder.Services.AddScoped<IDbConnection>(_ => new SqlConnection(connStr));

builder.Services.AddCors(opt =>
{
    opt.AddPolicy("AllowSpa", policy => policy
        .AllowAnyOrigin()
        .AllowAnyHeader()
        .AllowAnyMethod());
});

var app = builder.Build();
app.UseSwagger();
app.UseSwaggerUI();
app.UseCors("AllowSpa");
app.MapControllers();
app.Run();

// ----- EF Context for the view -----
public class StoreSampleContext : DbContext
{
    public StoreSampleContext(DbContextOptions<StoreSampleContext> opt) : base(opt) {}
    public DbSet<CustomerPrediction> CustomerPredictions => Set<CustomerPrediction>();

    protected override void OnModelCreating(ModelBuilder b)
    {
        b.Entity<CustomerPrediction>().ToView("CustomersNextOrderPrediction", schema: "Sales").HasNoKey();
        b.Entity<CustomerPrediction>().Property(x => x.CustId).HasColumnName("CustId");
        b.Entity<CustomerPrediction>().Property(x => x.CustomerName).HasColumnName("Customer Name");
        b.Entity<CustomerPrediction>().Property(x => x.LastOrderDate).HasColumnName("Last Order Date");
        b.Entity<CustomerPrediction>().Property(x => x.NextPredictedOrder).HasColumnName("Next Predicted Order");
    }
}
public class CustomerPrediction
{
    public int CustId { get; set; }
    public string CustomerName { get; set; } = "";
    public DateTime? LastOrderDate { get; set; }
    public DateTime? NextPredictedOrder { get; set; }
}
