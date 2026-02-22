using Microsoft.IdentityModel.Tokens;
using PodatkomatBackEnd.Models;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using PodatkomatBackEnd.Models;

namespace PodatkomatBackEnd.Logic
{
    public static class JwtToken
    {
        public static string GenerateJwtToken(User user)
        {
            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.NameIdentifier, user.id.ToString()),
                new Claim(ClaimTypes.Email, user.email),
                new Claim(ClaimTypes.Name, user.name)
            };

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes("TWOJ_BARDZO_DLUGI_I_BEZPIECZNY_KLUCZ_32_ZNAKI"));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: "Podatkomat",
                audience: "Podatkomat",
                claims: claims,
                expires: DateTime.Now.AddDays(2),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}
