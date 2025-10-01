import React from 'react'
import "../../assets/hero.css";
import chairs1 from "../../assets/chairs1.png"
import chairs2 from "../../assets/chairs2.png"
import chairs3 from "../../assets/chairs3.png"
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function Hero() {
  return (
    <>
    <Container>
    <Row className='hero'>
        <Col md={7} className='hero-sec1'>
            <a href="#">
            <img src={chairs1} className="img-fluid chairs1"/>
            </a>                
        </Col>
        <Col md={5} className='hero-sec2'>
            <div className='hero-sec21'>
            <a href="#">
            <img src={chairs2} className="img-fluid chairs2"/>
            </a>
            </div>
            <div className='hero-sec22'>
            <a href="#">
            <img src={chairs3} className="img-fluid chairs3"/>
            </a>
            </div>
        </Col>
    </Row>
    </Container>
    </>
    
  )
}

export default Hero