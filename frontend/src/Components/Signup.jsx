import React, { useState } from 'react';
import Container from 'react-bootstrap/Container';
import "../assets/signin.css";
import eye from "../assets/eye.png";
import gooling from "../assets/gooling.png";
import banana from "../assets/banana.png";
import { useNavigate } from 'react-router-dom';

function Signup({ onSignUp }) {
    const [passwordVisible, setPasswordVisible] = useState(false);

    const togglePasswordVisibility = () => {
        setPasswordVisible((prevState) => !prevState);
    };

    const navigate = useNavigate(); 

    const handleNavigateToSignIn = (e) => {
        e.preventDefault(); 
        navigate('/signin'); 
    };

    return (
        <>
            <Container>
                <div className='signin'>
                    <div className='signin-sec1'>
                        <p>Sign Up</p>
                    </div>
                    <div className='signin-sec2'>
                        <form className="signin-form">
                            <input className="signinname" type="text" placeholder="Fullname" />
                            <input className="signinemail" type="email" placeholder="Email" />
                            <input className="signinno" type="text" placeholder="Phone Number" />
                            <div className='pswd-container'>
                                <input
                                    className="signinpassword"
                                    type={passwordVisible ? 'text' : 'password'}
                                    placeholder="Password"
                                />
                                <img
                                    src={eye}
                                    className='eye'
                                    id="togglePasswordIcon"
                                    onClick={togglePasswordVisibility}
                                />
                            </div>
                            <button className='signin-btn1'  onClick={handleNavigateToSignIn}>
                                <p>Sign Up</p>
                            </button>
                            <div className='signin-divider'>
                                <div className='signin-line'></div>
                                <p className='divider-p'>Or</p>
                                <div className='signin-line'></div>
                            </div>
                            <button className='signin-btn2'>
                                <img src={gooling} className='gooling' />
                                <p>Sign In with Google</p>
                            </button>
                            <button className='signin-btn3'>
                                <img src={banana} className='banana' />
                                <p>Sign In with Banana Cloud</p>
                            </button>
                        </form>
                        <div className='btn-link'>
                            <p>Do you have an account? <button className='buttons' onClick={handleNavigateToSignIn}> Sign In</button></p>
                        </div>
                    </div>
                </div>
            </Container>
        </>
    );
}

export default Signup;