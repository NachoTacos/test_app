using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using api_test.Data;
using api_test.Models;

namespace api_test.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UsuariosController : ControllerBase
{
    private readonly Db_context _context;

    public UsuariosController(Db_context context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Usuario>>> GetUsuarios()
    {
        return await _context.usuarios
            .Include(u => u.Rol)
            .ToListAsync();
    }

    // 2. POST: api/usuarios/asignar-rol
    [HttpPost("asignar-rol")]
    public async Task<IActionResult> AsignarRol([FromBody] Asignar_rol dto)
    {
        var solicitante = await _context.usuarios.FindAsync(dto.SolicitanteId);
        
        if (solicitante == null || solicitante.IdRol != 1)
        {
            return StatusCode(403, new { mensaje = "Solo los admins pueden modificar roles" });
        }

        var usuarioTarget = await _context.usuarios.FindAsync(dto.UsuarioId);
        if (usuarioTarget == null)
        {
            return NotFound(new { mensaje = "Usuario no encontrado" });
        }

        var rolExiste = await _context.roles.AnyAsync(r => r.IdRol == dto.NuevoRolId);
        if (!rolExiste)
        {
            return BadRequest(new { mensaje = "Rol no valido." });
        }
        usuarioTarget.IdRol = dto.NuevoRolId;
        await _context.SaveChangesAsync();

        return Ok(new { mensaje = $"Rol de {usuarioTarget.Nombre} actualizado con éxito." });
    }
}