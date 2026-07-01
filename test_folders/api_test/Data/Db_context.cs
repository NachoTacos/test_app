using Microsoft.EntityFrameworkCore;
using api_test.Models;

namespace api_test.Data;

public class Db_context : DbContext
{
    public Db_context(DbContextOptions<Db_context> options) : base(options) { }

    public DbSet<Usuario> usuarios { get; set; }
    public DbSet<Rol> roles { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Configuración de llaves primarias si los nombres no siguen la convención estándar de EF
        modelBuilder.Entity<Rol>().HasKey(r => r.IdRol);
        modelBuilder.Entity<Usuario>().HasKey(u => u.IdUsuario);

        // Relación uno a muchos
        modelBuilder.Entity<Usuario>()
            .HasOne(u => u.Rol)
            .WithMany()
            .HasForeignKey(u => u.IdRol);
    }
}