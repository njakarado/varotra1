using Microsoft.EntityFrameworkCore;
using SalesApi.Models;

namespace SalesApi.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Commercial> Commercials => Set<Commercial>();
    public DbSet<Address> Addresses => Set<Address>();
    public DbSet<Opportunity> Opportunities => Set<Opportunity>();
    public DbSet<Prime> Primes => Set<Prime>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Commercial>(e =>
        {
            e.Property(p => p.LastName).HasMaxLength(100).IsRequired();
            e.Property(p => p.FirstName).HasMaxLength(100).IsRequired();
            e.Property(p => p.Email).HasMaxLength(256);
            e.Property(p => p.Phone).HasMaxLength(30);

            e.HasOne(c => c.Address)
             .WithOne(a => a.Commercial)
             .HasForeignKey<Address>(a => a.CommercialId)
             .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<Address>(e =>
        {
            e.Property(p => p.Street1).HasMaxLength(200).IsRequired();
            e.Property(p => p.Street2).HasMaxLength(200);
            e.Property(p => p.ZipCode).HasMaxLength(20).IsRequired();
            e.Property(p => p.City).HasMaxLength(100).IsRequired();
            e.Property(p => p.Country).HasMaxLength(2).IsRequired();
            e.HasIndex(a => a.CommercialId).IsUnique();
        });

        modelBuilder.Entity<Opportunity>(e =>
        {
            e.Property(p => p.Name).HasMaxLength(200).IsRequired();
            e.Property(p => p.Amount).HasColumnType("decimal(18,2)");
            e.HasOne(o => o.Commercial)
             .WithMany(c => c.Opportunities)
             .HasForeignKey(o => o.CommercialId)
             .OnDelete(DeleteBehavior.Cascade);
        });

        modelBuilder.Entity<Prime>(e =>
        {
            e.Property(p => p.Amount).HasColumnType("decimal(18,2)");
            e.HasOne(p => p.Opportunity)
             .WithMany(o => o.Primes)
             .HasForeignKey(p => p.OpportunityId)
             .OnDelete(DeleteBehavior.Cascade);
        });
    }
}
