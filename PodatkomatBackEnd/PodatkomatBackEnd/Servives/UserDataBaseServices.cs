using Microsoft.AspNetCore.Mvc;
using PodatkomatBackEnd.Data;
using PodatkomatBackEnd.Models;
using Microsoft.EntityFrameworkCore;
using System.Linq;
using PodatkomatBackEnd.Exceptions;
using PodatkomatBackEnd.Logic;
namespace PodatkomatBackEnd.Services
{
    public class UserDataBaseServices
    {
        private readonly UserContext userContext;

        public UserDataBaseServices(UserContext context)
        {
            userContext = context;
        }

        public async Task<RequestResult> AddUser(User user)
        {
            try
            {
                if (string.IsNullOrEmpty(user.id))
                {
                    user.id = Guid.NewGuid().ToString();
                }

                await IsEmailUsed(user.email);
                ValidateUser.IsValid(user);
        
                await userContext.AddAsync(user);
                await userContext.SaveChangesAsync();
                return new RequestResult(true, "sukces");
            }
            catch (BadUserValidationException ex)
            {
                return new RequestResult(false, ex.Message);
            }
            catch (AlreadyUsedEmailException ex)
            {
                return new RequestResult(false, ex.Message);
            }
            catch (Exception ex)
            {
                return new RequestResult(false, "bląd podczas dodawania uzytkownika do bazy");
            }
        }

        public async Task<RequestResult> IsEmailUsed(string email)
        {
            try
            {
                bool alreadyExists = await userContext.users.AnyAsync(u => u.email == email);

                if (alreadyExists)
                {
                    throw new AlreadyUsedEmailException("Email jest już użyty");

                }

                return new RequestResult(true, "email nie używany");
            }
            catch(AlreadyUsedEmailException ex)
            {
                return new RequestResult(false, ex.Message);
            }


        }
        public async Task<LoginRequestResult> Login(LoginReq req)
        {
            var user = await userContext.users.FirstOrDefaultAsync(x => x.email == req.email && x.password == req.password);

            if(user == null)
            {
                return new LoginRequestResult(false, "Błędny email lub hasło", string.Empty);
            }

            string token = JwtToken.GenerateJwtToken(user);

            
            return new LoginRequestResult(true, "Zalogowano", token);
        }
    }
}
