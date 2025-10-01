import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import "../../assets/aboutbtm.css";
import play from "../../assets/play.png"

function Aboutbtm() {
  return (
    <>
    <Container>
        <div className='aboutbtm'>
            <div className='aboutsec6'>
                <p className='aboutsec61'>
                Our Team
                </p>
                <p className='aboutsec62'>
                Our core team manages qommarket and its divisions to produce the best sales.
                </p>
            </div>
            <div className='aboutsec7'>
                <Row className='g-5'>
                    <Col md={4}>
                    <div className='aboutsec71'>
                        <div className='aboutsec711'>

                        </div>
                        <div className='aboutsec712'>
                            <p className='aboutsec7121'>Abdul Mostafa</p>
                            <p className='aboutsec7122'>CEO</p>
                        </div>
                    </div>
                    </Col>
                    <Col md={4}>
                    <div className='aboutsec71'>
                        <div className='aboutsec711'>

                        </div>
                        <div className='aboutsec712'>
                            <p className='aboutsec7121'>Amir Khan</p>
                            <p className='aboutsec7122'>COO</p>
                        </div>
                    </div>
                    </Col>
                    <Col md={4}>
                    <div className='aboutsec71'>
                        <div className='aboutsec711'>

                        </div>
                        <div className='aboutsec712'>
                            <p className='aboutsec7121'>Rubin Neves</p>
                            <p className='aboutsec7122'>CTO</p>
                        </div>
                    </div>
                    </Col>
                </Row>
            </div>
        </div>
    </Container>
    </>
  )
}

export default Aboutbtm