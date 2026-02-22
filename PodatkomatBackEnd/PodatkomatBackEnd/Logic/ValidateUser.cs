using System.Text.RegularExpressions;
using PodatkomatBackEnd.Models;
using PodatkomatBackEnd.Exceptions;

namespace PodatkomatBackEnd.Logic
{
    public static class ValidateUser
    {
        public static void IsValid(User user)
        {
            var nameRegex = new Regex(@"^[a-zA-ZàáâäãåąčćęèéêëėįìíîïłńòóôöõøùúûüųūÿýżźñçčšžÀÁÂÄÃÅĄĆČĖĘÈÉÊËÌÍÎÏĮŁŃÒÓÔÖÕØÙÚÛÜŲŪŸÝŻŹÑßÇŒÆČŠŽ∂ð ,.'-]+$");
            var emailRegex = new Regex(@"^[^\s@]+@[^\s@]+\.[^\s@]+$");
            var passwordRegex = new Regex(@"^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_])[A-Za-z\d@$!%*?&_]{8,}$");

            bool IsSafe(string text)
            {
                if (string.IsNullOrEmpty(text)) return true;
                var unsafeChars = new Regex(@"['"";<>|\-]");
                var unsafeSequences = new Regex(@"--");
                return !unsafeChars.IsMatch(text) && !unsafeSequences.IsMatch(text);
            }

            // Walidacja Imienia
            if (string.IsNullOrWhiteSpace(user.name) || user.name.Trim().Length < 3)
                throw new BadUserValidationException("Imię musi mieć co najmniej 3 znaki.");

            if (user.name.Length > 50)
                throw new BadUserValidationException("Imię może mieć maksymalnie 50 znaków.");

            if (!IsSafe(user.name))
                throw new BadUserValidationException("Imię zawiera niedozwolone znaki specjalne.");

            if (!nameRegex.IsMatch(user.name))
                throw new BadUserValidationException("Imię nie może zawierać cyfr.");

            // Walidacja Nazwiska
            if (string.IsNullOrWhiteSpace(user.surname) || user.surname.Trim().Length < 2)
                throw new BadUserValidationException("Nazwisko musi mieć co najmniej 2 znaki.");

            if (user.surname.Length > 100)
                throw new BadUserValidationException("Nazwisko może mieć maksymalnie 100 znaków.");

            if (!IsSafe(user.surname))
                throw new BadUserValidationException("Nazwisko zawiera niedozwolone znaki specjalne.");

            if (!nameRegex.IsMatch(user.surname))
                throw new BadUserValidationException("Nazwisko nie może zawierać cyfr.");

            // Walidacja Email
            if (!IsSafe(user.email))
                throw new BadUserValidationException("Email zawiera niedozwolone znaki.");

            if (string.IsNullOrEmpty(user.email) || !emailRegex.IsMatch(user.email))
                throw new BadUserValidationException("Wprowadź poprawny adres e-mail.");

            // Walidacja Hasła
            if (!IsSafe(user.password))
                throw new BadUserValidationException("Hasło zawiera niedozwolone znaki specjalne.");

            if (string.IsNullOrEmpty(user.password) || !passwordRegex.IsMatch(user.password))
                throw new BadUserValidationException("Hasło: min. 8 znaków, duża i mała litera, cyfra oraz znak specjalny (np. _).");

            if (!user.PrivacyPolicyAccepted)
                throw new BadUserValidationException("Musisz zaakceptować regulamin.");
            
        }
    }
}