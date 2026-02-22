namespace PodatkomatBackEnd.Models
{
    public class LoginRequestResult : RequestResult
    {

        public string Token { get; set; }

        public LoginRequestResult(bool success, string message, string token) : base(success, message)
        {
            this.Token = token;
        }
    }
}
