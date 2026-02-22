import './Login.css'
import { useState } from 'react';
import { LoginScript } from './LoginScript';

export const LoginPage = ()=> {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [invalidLogin, setInvalidLogin] = useState(false);
    const [LoginError, setLoginError] = useState("Nie prawidłowy email lub hasło");
    

    return (
         <>
                    <div className="form-container">
                    
                    <form id="loginForm" onSubmit={
                        async (e) => {
                            e.preventDefault();

                            const result = await LoginScript(email, password);

                            if(result.Success && result.Token != "") {
                                setInvalidLogin(false);
                                
                            }
                            else {
                                setInvalidLogin(true);
                            }
                        }
                        }>
        
                        <h3>Zaloguj się</h3>
        
                       
        
                        <div className="mb-3" >
                            <label  className="form-label formInput">
                                email 
                                <input type="email" className="form-control" id="email" name="email" required onChange={ (e) => ( setEmail(e.target.value)) }/>
                            </label>
                        </div>
                        <div className="mb-3">
                            <label className="form-label formInput">
                                haslo 
                                <input type="password" className="form-control" id="password" name="password" required onChange={ (e) => ( setPassword(e.target.value)) }/>
                                {invalidLogin && <h6 className="errorText">{LoginError}</h6>}
                            </label>
                        </div>
                        
                        
                        <button type="submit" className="btn btn-primary w-100 formInput">Zaloguj się</button>
                    </form>
                    
                </div>
        
                </>
    )
}