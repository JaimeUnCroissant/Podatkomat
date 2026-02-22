namespace PodatkomatBackEnd.Exceptions
{
    public class AlreadyUsedEmailException : Exception
    {
        public AlreadyUsedEmailException(string message) : base(message) { }
    }
}
