import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import "../../assets/abouttop.css";
import play from "../../assets/play.png"

function Abouttop() {
  return (
    <>
    <Container>
        <div className='abouttop'>
            <div className='aboutsec1'>
                <p>About The Company</p>
            </div>
            <div className="aboutline"></div>
            <div className='aboutsec2'>
                <p>Qommarket is your go-to source for top-quality computers and electronics.
                     We offer a wide range of products, from powerful laptops and desktops 
                     to the latest smartphones and smart home devices. Our mission is to bring 
                     the latest technology to everyone, with competitive prices and outstanding 
                     customer service. Shop with us and experience the future of technology.</p>
            </div>
            <div className='aboutsec3'>
                <div className='aboutsec31'>
                    <div className='aboutsec311'>
                        <img src={play} className='play' />
                    </div>
                </div>
            </div>
        </div>
    </Container>
    </>
  )
}

export default Abouttop