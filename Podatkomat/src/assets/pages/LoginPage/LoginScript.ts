import { UrlBuilder } from "../../modules/UrlBuilder";

export  const  LoginScript = async(email: string, password: string) =>  {

    const params = { 
            email: email, 
            password: password 
        };
    
    const urlBuilder = new UrlBuilder();
    const url = urlBuilder.buildWithQuery('User', 'login', params);

    try{
        const result = await fetch(url, {
        method: 'GET',
        credentials: 'include', 
        headers: { 'Content-Type': 'application/json' },
    });
        const resultJson = await result.json();
        //console.log("ODPOWIEDŹ SERWERA:", resultJson);
        return await resultJson;
    } catch (error) {
        console.error("BRAK POŁĄCZENIA Z SERWEREM", error);
        return { Success: false, Message: "Serwer nie odpowiada" };
    }
}