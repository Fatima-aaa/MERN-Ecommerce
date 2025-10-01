import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import "../../assets/cartbtm.css";
import "../../assets/contentproduct.css"
import arrowrgt from "../../assets/arrow-rgt.svg"
import star from "../../assets/orngstar.png"
import heart2 from "../../assets/heart2.svg"

function Cartbtm() {
  return (
    <>
    <Container>
      <div className='cartbtm'>
        <div className='cartbtm-sec1'>
          <div className='cartbtm-sec11'>
            <p>Popular Product</p>
          </div>
          <div className='cartbtm-sec12'>
            <p>View All</p>
            <img src={arrowrgt} />
          </div>
        </div>
        <div className='cartbtm-sec2'>
            <Row className='contentproduct-sec22 g-3'>
                        
                        <Col md={3}>
                        <div className='contentproduct-card'>
                            <div className='contentproduct-card1'>
                                            <div className='c-top'>
                                <div className='contentproduct-card11'>
                                    <div className='contentproduct-card111'>
                                        <img src={star} className='star' />
                                    </div>
                                    <div className='contentproduct-card112'>
                                        <p>5.0</p>
                                    </div>
                                </div>
                                <div className='contentproduct-card12'>
                                    <img src={heart2} className='heart2' />
                                </div>
                                            </div>
                            </div>
                            <div className='contentproduct-card2'>
                                <div className='contentproduct-card21'>
                                    <p>Headset T50RP MK3N - Black and Red</p>
                                    <span>200 item sold</span>
                                </div>
                                <div className='contentproduct-card22'>
                                    <div className='contentproduct-card221'>
                                        <p>$100</p>
                                    </div>
                                    <div className='contentproduct-card222'>
                                        <p>Buy</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        </Col>
                        <Col md={3}>
                        <div className='contentproduct-card'>
                            <div className='contentproduct-card1'>
                                           <div className='c-top'>
                                <div className='contentproduct-card11'>
                                    <div className='contentproduct-card111'>
                                        <img src={star} className='star' />
                                    </div>
                                    <div className='contentproduct-card112'>
                                        <p>5.0</p>
                                    </div>
                                </div>
                                <div className='contentproduct-card12'>
                                    <img src={heart2} className='heart2' />
                                </div>
                                            </div>
                            </div>
                            <div className='contentproduct-card2'>
                                <div className='contentproduct-card21'>
                                    <p>Headset T50RP MK3N - Black and Red</p>
                                    <span>200 item sold</span>
                                </div>
                                <div className='contentproduct-card22'>
                                    <div className='contentproduct-card221'>
                                        <p>$100</p>
                                    </div>
                                    <div className='contentproduct-card222'>
                                        <p>Buy</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        </Col>
                        <Col md={3}>
                        <div className='contentproduct-card'>
                            <div className='contentproduct-card1'>
                            <div className='c-top'>
                                <div className='contentproduct-card11'>
                                    <div className='contentproduct-card111'>
                                        <img src={star} className='star' />
                                    </div>
                                    <div className='contentproduct-card112'>
                                        <p>5.0</p>
                                    </div>
                                </div>
                                <div className='contentproduct-card12'>
                                    <img src={heart2} className='heart2' />
                                </div>
                                            </div>
                            </div>
                            <div className='contentproduct-card2'>
                                <div className='contentproduct-card21'>
                                    <p>Headset T50RP MK3N - Black and Red</p>
                                    <span>200 item sold</span>
                                </div>
                                <div className='contentproduct-card22'>
                                    <div className='contentproduct-card221'>
                                        <p>$100</p>
                                    </div>
                                    <div className='contentproduct-card222'>
                                        <p>Buy</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        </Col>
                        <Col md={3}>
                        <div className='contentproduct-card'>
                            <div className='contentproduct-card1'>
                            <div className='c-top'>
                                <div className='contentproduct-card11'>
                                    <div className='contentproduct-card111'>
                                        <img src={star} className='star' />
                                    </div>
                                    <div className='contentproduct-card112'>
                                        <p>5.0</p>
                                    </div>
                                </div>
                                <div className='contentproduct-card12'>
                                    <img src={heart2} className='heart2' />
                                </div>
                                            </div>
                            </div>
                            <div className='contentproduct-card2'>
                                <div className='contentproduct-card21'>
                                    <p>Headset T50RP MK3N - Black and Red</p>
                                    <span>200 item sold</span>
                                </div>
                                <div className='contentproduct-card22'>
                                    <div className='contentproduct-card221'>
                                        <p>$100</p>
                                    </div>
                                    <div className='contentproduct-card222'>
                                        <p>Buy</p>
                                    </div>
                                </div>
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

export default Cartbtm