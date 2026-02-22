namespace PodatkomatBackEnd.Models
{
    public class RequestResult
    {
        public bool Success { get; set; }
        public string Message { get; set; }

        public RequestResult(bool success, string message)
        {
            Success = success; 
            Message = message; 
        }
    }
}
