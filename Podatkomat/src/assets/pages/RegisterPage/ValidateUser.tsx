import { RegisterUser } from "./RegisterUser";
import { ValidationResult } from "./ValidationResult";


export const ValidateUser = (user: RegisterUser): ValidationResult => {
    const result: ValidationResult = new ValidationResult();
    
    const nameRegex = /^[a-zA-ZàáâäãåąčćęèéêëėįìíîïłńòóôöõøùúûüųūÿýżźñçčšžÀÁÂÄÃÅĄĆČĖĘÈÉÊËÌÍÎÏĮŁŃÒÓÔÖÕØÙÚÛÜŲŪŸÝŻŹÑßÇŒÆČŠŽ∂ð ,.'-]+$/u;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&_])[A-Za-z\d@$!%*?&_]{8,}$/;

    const isSafe = (text: string): boolean => {
        const unsafeChars = /['";<>|\-]/; 
        const unsafeSequences = /--/;
        return !unsafeChars.test(text) && !unsafeSequences.test(text);
    };

    if (user.name.trim().length < 3) {
        result.nameError = "Imię musi mieć co najmniej 3 znaki.";
        result.isValid = false;
    } else if (user.name.length > 50) {
        result.nameError = "Imię może mieć maksymalnie 50 znaków.";
        result.isValid = false;
    } else if (!isSafe(user.name)) {
        result.nameError = "Imię zawiera niedozwolone znaki specjalne.";
        result.isValid = false;
    } else if (!nameRegex.test(user.name)) {
        result.nameError = "Imię nie może zawierać cyfr.";
        result.isValid = false;
    }

    if (user.surname.trim().length < 2) {
        result.surnameError = "Nazwisko musi mieć co najmniej 2 znaki.";
        result.isValid = false;
    } else if (user.surname.length > 100) {
        result.surnameError = "Nazwisko może mieć maksymalnie 100 znaków.";
        result.isValid = false;
    } else if (!isSafe(user.surname)) {
        result.surnameError = "Nazwisko zawiera niedozwolone znaki specjalne.";
        result.isValid = false;
    } else if (!nameRegex.test(user.surname)) {
        result.surnameError = "Nazwisko nie może zawierać cyfr.";
        result.isValid = false;
    }

    if (!isSafe(user.email)) {
        result.emailError = "Email zawiera niedozwolone znaki.";
        result.isValid = false;
    } else if (!emailRegex.test(user.email)) {
        result.emailError = "Wprowadź poprawny adres e-mail.";
        result.isValid = false;
    }

    if (!isSafe(user.password || "")) {
        result.passwordError = "Hasło zawiera niedozwolone znaki specjalne.";
        result.isValid = false;
    } else if (!user.password || !passwordRegex.test(user.password)) {
        result.passwordError = "Hasło: min. 8 znaków, duża i mała litera, cyfra oraz znak specjalny (np. _).";
        result.isValid = false;
    }

    if (user.password !== user.password2) {
        result.confirmPasswordError = "Hasła nie są identyczne.";
        result.isValid = false;
    }

    if (!user.privacyPolicyAccepted) {
        result.privacyAcceptedError = "Musisz zaakceptować regulamin.";
        result.isValid = false;
    }

    return result;
};