import { UrlBuilder } from "../../modules/UrlBuilder";

export const isEmailUsed = async (email: string) => {
    try {
        const urlBuilder = new UrlBuilder();
        
        const url = urlBuilder.buildWithQuery('User', 'isEmailUsed', { email: email });

        const response = await fetch(url, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
        });

        return await response.json(); 
    } catch (error) {
        console.error("BRAK POŁĄCZENIA Z SERWEREM", error);
        return { Success: false, Message: "Serwer nie odpowiada" };
    }
};