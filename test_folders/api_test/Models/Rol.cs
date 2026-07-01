using System.ComponentModel.DataAnnotations.Schema;

namespace api_test.Models; // Ajusta el namespace al de tu proyecto si es distinto

[Table("roles")]
public class Rol
{
    [Column("id_rol")]
    public int IdRol { get; set; }

    [Column("nombre_rol")]
    public string NombreRol { get; set; } = null!;
}