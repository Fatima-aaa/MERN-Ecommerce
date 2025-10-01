import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import "../../assets/newsblog.css";
import arrowrgt from "../../assets/arrow-rgt.svg"
import newsblogimg1 from "../../assets/newsblogimg1.png"
import newsblogimg2 from "../..//assets/newsblogimg2.png"

function Newsblog() {
  return (
    <>
    <Container>
        <Row>
        <div className='newsblog'>

            <Row>
            <div className='newsblog-sec1'>
                <Col md={5}>
                <div className='newsblog-sec11'>
                    <p>News Blog About Electronics</p>
                </div>
                </Col>
                <Col md={2}>
                <div className='newsblog-sec12'>
                    <span>View All</span>
                    <a href="#">
                    <img src={arrowrgt} className="arrowrgt"/>
                    </a> 
                </div>
                </Col>
            </div>

            <div className='newsblog-sec2'>
                <Col md={3}>
                <div className='newsblog-card'>
                    <div className='newsblog-card1'>
                        <img src={newsblogimg1} className="newsblogimg1"/>
                    </div>
                    <div className='newsblog-card2'>
                        <div className='newsblog-card21'>
                            <span>08 June 2024</span>
                            <div className='elipse'></div>
                            <span>Rodrigo</span>
                        </div>
                        <div className='newsblog-card22'>
                            <p>TI gets $4.6bn in Chips Act funding</p>
                        </div>
                    </div>
                    <div className='newsblog-card3'>
                        <p>Read More</p>
                    </div>
                </div>
                </Col>
                <Col md={3}>
                <div className='newsblog-card'>
                <div className='newsblog-card1'>
                        <img src={newsblogimg2} className="newsblogimg1"/>
                    </div>
                    <div className='newsblog-card2'>
                        <div className='newsblog-card21'>
                            <span>08 June 2024</span>
                            <div className='elipse'></div>
                            <span>Rodrigo</span>
                        </div>
                        <div className='newsblog-card22'>
                            <p>Qindows Finally Expands FAT32 Formatting From 32GB to 2TB</p>
                        </div>
                    </div>
                    <div className='newsblog-card3'>
                        <p>Read More</p>
                    </div>
                </div>
                </Col>
                <Col md={3}>
                <div className='newsblog-card'>
                <div className='newsblog-card1'>
                        <img src={newsblogimg1} className="newsblogimg1"/>
                    </div>
                    <div className='newsblog-card2'>
                        <div className='newsblog-card21'>
                            <span>08 June 2024</span>
                            <div className='elipse'></div>
                            <span>Rodrigo</span>
                        </div>
                        <div className='newsblog-card22'>
                            <p>Video game performers announce strike, citing artificial intelligence</p>
                        </div>
                    </div>
                    <div className='newsblog-card3'>
                        <p>Read More</p>
                    </div>
                </div>
                </Col>
            </div>
            </Row>

        </div>
        </Row>
    </Container>
    </>
  )
}

export default Newsblog