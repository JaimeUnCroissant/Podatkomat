export class RegisterUser {
    id: string;
    name: string;
    surname: string;
    email: string;
    password?: string;
    password2: string
    privacyPolicyAccepted: boolean;

    constructor(
        name: string = "",
        surename: string = "",
        email: string = "",
        password: string = "",
        password2 : string,
        privacyPolicyAccepted: boolean = false
    ) {
        this.id = ""; 
        this.name = name;
        this.surname = surename;
        this.email = email;
        this.password2 = password2
        this.privacyPolicyAccepted = privacyPolicyAccepted;
        this.password = password;
    }
}