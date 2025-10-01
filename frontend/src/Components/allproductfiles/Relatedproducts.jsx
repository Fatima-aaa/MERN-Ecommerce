import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import "../../assets/relatedproducts.css";
import "../../assets/contentproduct.css";
import arrowrgt from "../../assets/arrow-rgt.svg"
import star from "../../assets/star.svg"
import heart2 from "../../assets/heart2.svg"
import headphones from "../../assets/headphones.png"

function Relatedproducts() {
  return (
    <>
     <Container>
    <div className='relatedproducts'>
        <Row>
            <div className='relatedproducts-sec1'>
                <Col md={5}>
                <div className='relatedproducts-sec11'>
                    <p>News Blog About Electronics</p>
                </div>
                </Col>
                <Col md={2}>
                <div className='relatedproducts-sec12'>
                    <span>View All</span>
                    <a href="#">
                    <img src={arrowrgt} className="arrowrgt"/>
                    </a> 
                </div>
                </Col>
            </div>
            <div className='relatedproducts-sec2'>
                <Row>
                    <Col md={3}>
                       <div className='relatedproduct-card'>
                         <div className='relatedproduct-card1'>
                            <div className='c-top'>
                              <div className='relatedproduct-card11'>
                                <div className='relatedproduct-card111'>
                                  <img src={star} className='star' />
                                </div>
                                <div className='relatedproduct-card112'>
                                  <p>5.0</p>
                                </div>
                              </div>
                              <div className='relatedproduct-card12'>
                               <img src={heart2} className='heart2' />
                              </div>
                            </div>
                            <img src={headphones} className='headphones'/>
                         </div>
                         <div className='relatedproduct-card2'>
                            <div className='contentproduct-card21'>
                                <p>Headset T50RP MK3N - Black and Red</p>
                                <span>200 item sold</span>
                            </div>
                            <div className='relatedproduct-card22'>
                                <div className='relatedproduct-card221'>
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
                       <div className='relatedproduct-card'>
                         <div className='relatedproduct-card1'>
                            <div className='c-top'>
                              <div className='relatedproduct-card11'>
                                <div className='relatedproduct-card111'>
                                  <img src={star} className='star' />
                                </div>
                                <div className='relatedproduct-card112'>
                                  <p>5.0</p>
                                </div>
                              </div>
                              <div className='relatedproduct-card12'>
                               <img src={heart2} className='heart2' />
                              </div>
                            </div>
                            <img src={headphones} className='headphones'/>
                         </div>
                         <div className='relatedproduct-card2'>
                            <div className='contentproduct-card21'>
                                <p>Headset T50RP MK3N - Black and Red</p>
                                <span>200 item sold</span>
                            </div>
                            <div className='relatedproduct-card22'>
                                <div className='relatedproduct-card221'>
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
                       <div className='relatedproduct-card'>
                         <div className='relatedproduct-card1'>
                            <div className='c-top'>
                              <div className='relatedproduct-card11'>
                                <div className='relatedproduct-card111'>
                                  <img src={star} className='star' />
                                </div>
                                <div className='relatedproduct-card112'>
                                  <p>5.0</p>
                                </div>
                              </div>
                              <div className='relatedproduct-card12'>
                               <img src={heart2} className='heart2' />
                              </div>
                            </div>
                            <img src={headphones} className='headphones'/>
                         </div>
                         <div className='relatedproduct-card2'>
                            <div className='contentproduct-card21'>
                                <p>Headset T50RP MK3N - Black and Red</p>
                                <span>200 item sold</span>
                            </div>
                            <div className='relatedproduct-card22'>
                                <div className='relatedproduct-card221'>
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
                       <div className='relatedproduct-card'>
                         <div className='relatedproduct-card1'>
                            <div className='c-top'>
                              <div className='relatedproduct-card11'>
                                <div className='relatedproduct-card111'>
                                  <img src={star} className='star' />
                                </div>
                                <div className='relatedproduct-card112'>
                                  <p>5.0</p>
                                </div>
                              </div>
                              <div className='relatedproduct-card12'>
                               <img src={heart2} className='heart2' />
                              </div>
                            </div>
                            <img src={headphones} className='headphones'/>
                         </div>
                         <div className='relatedproduct-card2'>
                            <div className='contentproduct-card21'>
                                <p>Headset T50RP MK3N - Black and Red</p>
                                <span>200 item sold</span>
                            </div>
                            <div className='relatedproduct-card22'>
                                <div className='relatedproduct-card221'>
                                    <p>$100</p>
                                </div>
                                <div className='relatedproduct-card222'>
                                    <p>Buy</p>
                                </div>
                            </div>
                          </div>
                        </div>
                    </Col>
                </Row>
            </div>
        </Row>
    </div>
    </Container>
    </>
   
  )
}

export default Relatedproducts