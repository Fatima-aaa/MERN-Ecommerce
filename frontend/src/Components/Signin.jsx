import React, { useState } from 'react';
import Container from 'react-bootstrap/Container';
import "../assets/signin.css";
import eye from "../assets/eye.png";
import gooling from "../assets/gooling.png";
import banana from "../assets/banana.png";
import { useNavigate } from 'react-router-dom'; 

function Signin() { 
  const [passwordVisible, setPasswordVisible] = useState(false);
  const navigate = useNavigate();

  
  const togglePasswordVisibility = () => {
    setPasswordVisible((prevState) => !prevState);
  };

  
  const handleSignIn = (e) => {
    e.preventDefault(); 
    navigate('/'); 
  };

  return (
    <>
      <Container>
        <div className='signin'>
          <div className='signin-sec1'>
            <p>Sign In</p>
          </div>
          <div className='signin-sec2'>
            <form className="signin-form">
              <input className="signinemail" type="email" placeholder="Email" />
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
              <p className='signin-p1'>
                Forgot your password? <a href='#'> Click Here</a>
              </p>
              <button className='signin-btn1' onClick={handleSignIn}>
                <p>Sign In</p>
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
              <p>Don't have an account yet? <a href='/Signup' > Sign Up</a> </p>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}

export default Signin;
