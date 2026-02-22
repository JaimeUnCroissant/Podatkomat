import { UrlBuilder } from "../../modules/UrlBuilder";
import { User } from "../../models/User";

export const AddUser = async (userData: User) => {
    try {
        const urlBuilder = new UrlBuilder();
        const response = await fetch(urlBuilder.build('User', 'AddUser'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData) 
        });

    
        return await response.json(); 

    } catch (error) {       
       
        console.error("BRAK POŁĄCZENIA Z SERWEREM");
        return { Success: false, Message: "Serwer nie odpowiada" + error };
    }
}