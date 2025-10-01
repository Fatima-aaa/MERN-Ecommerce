import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import "../../assets/electronics.css";
import arrowrgt from "../../assets/arrow-rgt.svg"
import electronicsimg from "../../assets/electronics-img.png"

function Electronics() {
  return (
    <>
    <Container>
        <Row>
            <div className='electronics'>
                
            <Row>
            <div className='electronics-sec1'>

                <Col md={5}>
                <div className='electronics-sec11'>
                    <p>Hot News Electronics</p>
                </div>
                </Col>
                <Col md={2}>
                <div className='electronics-sec12'>
                    <span>View All</span>
                    <a href="#">
                    <img src={arrowrgt} className="arrowrgt"/>
                    </a> 
                </div>
                </Col>
            </div>

            <Row>
              <div className='electronics-sec2'>
                <div className='electronics-sec21'>
                  <Row>
                    <Col md={3}>
                      <div className='electronics-card'>
                        <div className='electronics-card1'>
                          <img src={electronicsimg} className='electronicsimg' />
                        </div>
                        <div className='electronics-card2'>
                          <div className='electronics-card21'>
                            <p>Headset T50RP MK3N - Black and Red</p>
                            <span>200 item sold</span>
                          </div>
                          <div className='electronics-card22'>
                            <div className='electronics-card221'>
                              <p>$100</p>
                            </div>
                            <div className='electronics-card222'>
                              <p>Buy</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Col>
                    <Col md={3}>
                      <div className='electronics-card'>
                        <div className='electronics-card1'>
                          <img src={electronicsimg} className='electronicsimg' />
                        </div>
                        <div className='electronics-card2'>
                          <div className='electronics-card21'>
                            <p>Joystick Game Controller</p>
                            <span>200 item sold</span>
                          </div>
                          <div className='electronics-card22'>
                            <div className='electronics-card221'>
                              <p>$100</p>
                            </div>
                            <div className='electronics-card222'>
                              <p>Buy</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Col>
                    <Col md={3}>
                      <div className='electronics-card'>
                        <div className='electronics-card1'>
                          <img src={electronicsimg} className='electronicsimg' />
                        </div>
                        <div className='electronics-card2'>
                          <div className='electronics-card21'>
                            <p>Japple iPhone X 256GB 3GB RAM</p>
                            <span>200 item sold</span>
                          </div>
                          <div className='electronics-card22'>
                            <div className='electronics-card221'>
                              <p>$100</p>
                            </div>
                            <div className='electronics-card222'>
                              <p>Buy</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Col>
                    <Col md={3}>
                      <div className='electronics-card'>
                        <div className='electronics-card1'>
                          <img src={electronicsimg} className='electronicsimg' />
                        </div>
                        <div className='electronics-card2'>
                          <div className='electronics-card21'>
                            <p>HBEATS SOLO PRO 1 Wireless Headphone</p>
                            <span>200 item sold</span>
                          </div>
                          <div className='electronics-card22'>
                            <div className='electronics-card221'>
                              <p>$100</p>
                            </div>
                            <div className='electronics-card222'>
                              <p>Buy</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </div>
                <div className='electronics-sec22'>
                <Row>
                    <Col md={3}>
                      <div className='electronics-card'>
                        <div className='electronics-card1'>
                          <img src={electronicsimg} className='electronicsimg' />
                        </div>
                        <div className='electronics-card2'>
                          <div className='electronics-card21'>
                            <p>Japple APhone X 256GB 3GB RAM</p>
                            <span>200 item sold</span>
                          </div>
                          <div className='electronics-card22'>
                            <div className='electronics-card221'>
                              <p>$100</p>
                            </div>
                            <div className='electronics-card222'>
                              <p>Buy</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Col>
                    <Col md={3}>
                      <div className='electronics-card'>
                        <div className='electronics-card1'>
                          <img src={electronicsimg} className='electronicsimg' />
                        </div>
                        <div className='electronics-card2'>
                          <div className='electronics-card21'>
                            <p>Apple iPhone X 256GB 3GB RAM</p>
                            <span>200 item sold</span>
                          </div>
                          <div className='electronics-card22'>
                            <div className='electronics-card221'>
                              <p>$100</p>
                            </div>
                            <div className='electronics-card222'>
                              <p>Buy</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Col>
                    <Col md={3}>
                      <div className='electronics-card'>
                        <div className='electronics-card1'>
                          <img src={electronicsimg} className='electronicsimg' />
                        </div>
                        <div className='electronics-card2'>
                          <div className='electronics-card21'>
                            <p>TV Android 123 Wireless</p>
                            <span>200 item sold</span>
                          </div>
                          <div className='electronics-card22'>
                            <div className='electronics-card221'>
                              <p>$100</p>
                            </div>
                            <div className='electronics-card222'>
                              <p>Buy</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Col>
                    <Col md={3}>
                      <div className='electronics-card'>
                        <div className='electronics-card1'>
                          <img src={electronicsimg} className='electronicsimg' />
                        </div>
                        <div className='electronics-card2'>
                          <div className='electronics-card21'>
                            <p>Drone Zirex With FHD Camera</p>
                            <span>200 item sold</span>
                          </div>
                          <div className='electronics-card22'>
                            <div className='electronics-card221'>
                              <p>$100</p>
                            </div>
                            <div className='electronics-card222'>
                              <p>Buy</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </div>
              </div>
            </Row>

            </Row>
            </div>
        </Row>
    </Container>
    </>
  )
}

export default Electronics