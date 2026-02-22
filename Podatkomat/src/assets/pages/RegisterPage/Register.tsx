import './Register.css'
import { AddUser } from './AddUser';
import { User } from '../../models/User';
import { ValidateUser } from './ValidateUser';
import { useState } from 'react';
import { RegisterUser } from './RegisterUser';
import { isEmailUsed } from "./isEmailUsed";

export const RegisterPage = () => {
    // forms varables
    const [name, setName] = useState('');
    const [surname, setSurname] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [privacyAccepted, setPrivacyAccepted] = useState(false);

    // formerror variables
    const [nameError, setNameError] = useState('');
    const [surNameError, setsurNameError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [confirmPasswordError, setConfirmPasswordError] = useState('')
    const [privacyPolicyAcceptedError, setprivacyPolicyAcceptedError] = useState('');

    return(

        <>
            <div className="form-container">
            
            <form id="loginForm" onSubmit={
                async (e) => {
                    e.preventDefault();
                    const registerUser = new RegisterUser(name, surname, email, password, confirmPassword, privacyAccepted);
                    
                    const validationResult = ValidateUser(registerUser)
                    setNameError("");
                    setsurNameError("");
                    setEmailError("");
                    setPasswordError("");
                    setConfirmPasswordError("");
                    setprivacyPolicyAcceptedError("");
                    if(validationResult.isValid)
                    {
                        const isEmailUsedResult = await isEmailUsed(email);
                        console.log(isEmailUsedResult)
                        if(isEmailUsedResult.Success == false)
                        {
                            setEmailError(isEmailUsedResult.Message);
                        }
                        else{
                            const newUser = new User(name, surname, email, password, privacyAccepted);
                            const result = AddUser(newUser)
                            console.log(result)
                        }
                        
                        
                    }
                    else
                    {
                        setNameError(validationResult.nameError);
                        setsurNameError(validationResult.surnameError);
                        setEmailError(validationResult.emailError);
                        setPasswordError(validationResult.passwordError);
                        setConfirmPasswordError(validationResult.confirmPasswordError)
                        setprivacyPolicyAcceptedError(validationResult.privacyAcceptedError);
                    }    
                }
                }>

                <h3>Zarejestruj się</h3>

                <div className="mb-3" >
                    <label  className="form-label formInput">
                        imię 
                        <input type="text" className="form-control" id="name" name="name" required  onChange={ (e) => ( setName(e.target.value)) }/>
                        {nameError && <h6 className="errorText">{nameError}</h6>}
                    </label>
                    
                </div>

                <div className="mb-3" >
                    <label  className="form-label formInput">
                        nazwisko 
                        <input type="text" className="form-control" id="surname" name="surname" required onChange={ (e) => ( setSurname(e.target.value)) }/>
                        {surNameError && <h6 className="errorText">{surNameError}</h6>}
                    </label>
                </div>

                <div className="mb-3" >
                    <label  className="form-label formInput">
                        email 
                        <input type="email" className="form-control" id="email" name="email" required onChange={ (e) => ( setEmail(e.target.value)) }/>
                        {emailError && <h6 className="errorText">{emailError}</h6>}
                    </label>
                </div>
                <div className="mb-3">
                    <label className="form-label formInput">
                        haslo 
                        <input type="password" className="form-control" id="password" name="password" required onChange={ (e) => ( setPassword(e.target.value)) }/>
                        {passwordError && <h6 className="errorText">{passwordError}</h6>}
                    </label>
                </div>
                <div className="mb-3">
                    <label className="form-label formInput">
                        powtórz haslo
                        <input type="password"  className="form-control " id="confirmPassword" name="confirmPassword" required onChange={ (e) => ( setConfirmPassword(e.target.value)) }/>
                        {confirmPasswordError && <h6 className="errorText">{confirmPasswordError}</h6>}
                    </label>
                    
                </div>

                <div className="mb-3 form-check" style={{ textAlign: 'left', paddingLeft: '2.5rem' }}>
                        <input 
                            type="checkbox" 
                            className="form-check-input" 
                            id="privacyCheck" 
                            checked={privacyAccepted}
                            onChange={(e) => setPrivacyAccepted(e.target.checked)}
                            required 
                        />
                        <label className="form-check-label text-light" htmlFor="privacyCheck" style={{ fontSize: '0.8rem' }}>
                            Akceptuję politykę prywatności i regulamin Podatkomatu
                            {privacyPolicyAcceptedError && <h6 className="errorText">{privacyPolicyAcceptedError}</h6>}
                        </label>
                    </div>
                
                <button type="submit" className="btn btn-primary w-100 formInput">Zarejestruj</button>
            </form>
            
        </div>

        </>
    )
}