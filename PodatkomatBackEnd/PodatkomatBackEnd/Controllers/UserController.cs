using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity.Data;
using Microsoft.AspNetCore.Mvc;
using PodatkomatBackEnd.Data;
using PodatkomatBackEnd.Models;
using PodatkomatBackEnd.Services;

namespace PodatkomatBackEnd.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : Controller
    {
        private readonly UserDataBaseServices userServices;

        public UserController(UserDataBaseServices userServices)
        {
            this.userServices = userServices;
        }

        [HttpPost("AddUser")]
        public async Task<IActionResult> AddUser([FromBody] User user)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(new RequestResult(false, "Niepoprawne dane wejściowe."));
            }

            var result = await userServices.AddUser(user);

            if (!result.Success) return BadRequest(result);

            return Ok(result); 
        }

        [HttpGet("isEmailUsed")]
        public async Task<IActionResult> isEmailUsed([FromQuery] string email)
        {
            var result = await userServices.IsEmailUsed(email);

            if (!result.Success) return BadRequest(result);

            return Ok(result);
        }

        [HttpGet("login")]
        public async Task<IActionResult> Login([FromQuery] LoginReq request)
        {
            var result = await userServices.Login(request);

            if (!result.Success) return BadRequest(result);

            var token = result.Token;


            var cookieOptions = new CookieOptions
            {
                HttpOnly = true,
                Secure = true,
                SameSite = SameSiteMode.None,
                Expires = DateTime.Now.AddDays(7)
            };

            Response.Cookies.Append("userToken", token, cookieOptions);

            return Ok(new { Success = true, Message = "Zalogowano pomyślnie" });
        }

        [HttpGet("isLogged")]
        [Authorize] 
        public IActionResult GetNisLoggedame()
        {
            
            var userName = User.Identity?.Name;
            return Ok(new { Message = $"Zalogowany" });
        }
    }
}
