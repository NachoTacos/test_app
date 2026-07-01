using System.ComponentModel.DataAnnotations.Schema;

namespace api_test.Models; // Ajusta el namespace al de tu proyecto si es distinto

[Table("usuarios")]
public class Usuario
{
    [Column("id_usuario")]
    public int IdUsuario { get; set; }

    [Column("nombre")]
    public string Nombre { get; set; } = null!;

    [Column("id_rol")]
    public int IdRol { get; set; }
    
    public Rol? Rol { get; set; }
}