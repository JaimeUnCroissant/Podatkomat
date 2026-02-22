namespace PodatkomatBackEnd.Exceptions
{
    public class BadUserValidationException : Exception
    {
        public BadUserValidationException(string message) : base(message) { }
    }
}
