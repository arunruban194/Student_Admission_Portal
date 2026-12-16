import { userSignup } from '../../Api/AuthenticationService';
import { errorMessage } from '../../Api/http';
import { useNavigate } from 'react-router-dom';
import React, { useState } from "react";
import '../Style.css';




const SignupPageUser = ({loading, error, ...props})=> {
    const usenavigate = useNavigate();
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [phonenumber, setPhonenumber] = useState('')





    const handleClick = (e) => {
        e.preventDefault()
        const addUser = { username, email, password, phonenumber }
        userSignup(addUser).then(() => {
            alert("Account created. Please log in.")
            usenavigate("/user/login")
        }).catch((error) => alert(errorMessage(error)))



        
    }
    


    return (
        <div className='area'>
            <ul class="circles">
                <li></li>
                <li></li>
                <li></li>
                <li></li>
                <li></li>
                <li></li>
                <li></li>
                <li></li>
                <li></li>
                <li></li>
            </ul>

            <section>

                <div class="container">
                    <div class="user signinBx">
                        <div class="imgBx"><img src="https://raw.githubusercontent.com/WoojinFive/CSS_Playground/master/Responsive%20Login%20and%20Registration%20Form/img1.jpg" alt="" /></div>

                        <div class="formBx">

                            <form className="my-login-validation" onSubmit={handleClick} noValidate={false}>
                                <h2>Create an account</h2>
                                <div className="form-group">
                                    <ul className="nav nav-tabs nav-justified" id="myTab" role="tablist">
                                        <li className="nav-item">
                                            <a className="nav-link active" id="profile-tab" data-toggle="tab" href="/user/signup" role="tab" aria-controls="profile" aria-selected="true">User</a>
                                        </li>
                                    </ul>
                                    <input type="email" className="form-control" id="username" value={username}
                                        onChange={(e) => setUsername(e.target.value)} placeholder="Your Email *" required />
                                </div>
                                <div className="form-group">
                                    <input type="text" name="txtEmpPhone" className="form-control"
                                        id="phonenumber" onChange={(e) => setPhonenumber(e.target.value)}
                                        placeholder="Your Phone *" value={phonenumber} required />
                                </div>
                                <div className="form-group">
                                    <input type="text" className="form-control" placeholder="Your Name *" onChange={(e) => setEmail(e.target.value)}
                                        id="email" value={email} required />
                                </div>
                                <div className="form-group">
                                    <input type="password" minLength={8} className="form-control" placeholder="Password (8 or more characters) *" value={password}
                                        onChange={(e) => setPassword(e.target.value)} id="password" required />
                                </div>
                                <div className="invalid-feedback">
                                    Password is required
                                </div>

                                <input type="submit" />

                                <p class="signup">
                                    Already have an account ?
                                    <a href="/user/login" onclick="toggleForm">Sign in.</a>
                                </p>
                            </form>
                        </div>
                    </div>

                </div>
            </section>

        </div>

    )
}

export default SignupPageUser