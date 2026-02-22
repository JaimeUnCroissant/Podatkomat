export class User {
    id: string;
    name: string;
    surname: string;
    email: string;
    password?: string;
    createdAt: Date;
    privacyPolicyAccepted: boolean;

    constructor(
        name: string = "",
        surname: string = "",
        email: string = "",
        password: string = "",
        privacyPolicyAccepted: boolean = false
    ) {
        this.id = ""; 
        this.name = name;
        this.surname = surname;
        this.email = email;
        this.createdAt = new Date(); 
        this.privacyPolicyAccepted = privacyPolicyAccepted;
        this.password = password;
    }
}