import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import "../../assets/aboutmid.css";
import play from "../../assets/play.png"

function Aboutmid() {
  return (
    <>
    <Container>
        <div className='aboutmid'>
            <Row className='g-5'>
                <Col md={6}>
                    <div className='aboutsec4'>
                        <div className='aboutsec41'>
                            <p className='aboutsec411'>
                            Our Mission
                            </p>
                            <p className='aboutsec412'>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer egestas semper placerat.
                             Aliquam dictum urna elit, vel fringilla ligula finibus at. Suspendisse gravida efficitur 
                             metus, non hendrerit nisi pretium non. Aenean commodo fringilla ex. Nunc eu massa justo.
                            </p>
                        </div>
                        <div className='aboutsec42'>
                            <p className='aboutsec421'>
                            Our Vission
                            </p>
                            <p className='aboutsec422'>
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer egestas semper placerat.
                             Aliquam dictum urna elit, vel fringilla ligula finibus at. Suspendisse gravida efficitur 
                             metus, non hendrerit nisi pretium non. Aenean commodo fringilla ex. Nunc eu massa justo.
                            </p>
                        </div>
                    </div>
                </Col>
                <Col md={6}>
                    <div className='aboutsec5'>

                    </div>
                </Col>
            </Row>
        </div>
    </Container>
    </>
  )
}

export default Aboutmid