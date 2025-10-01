import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import "../../assets/promodeals.css";
import promoimg3 from "../../assets/promoimg3.png"
import arrowrgt from "../../assets/arrow-rgt.svg"
import bag2 from "../../assets/bag-2.png"
import heart from "../../assets/heart2.svg"


function Promodeals() {
  return (
    <>
    <Container>
        <Row className='promodeals'>
            <Row className='promo-sec1'>
                <Col md={5} className='promo-span1'>
                <p>Flash Sale Deals</p>
                <span>
                <p>05</p>:
                <p>02</p>:
                <p>00</p>
                </span>
                </Col>
                <Col md={2} className='promo-span2'>
                <span>View All</span>
                <a href="#">
                <img src={arrowrgt} className="arrowrgt"/>
                </a> 
                </Col>
            </Row>

            <Row className='promo-sec2'>
              <Col md={3} className='promo-card1'>
              <div className='promo-img'>
              <img src={promoimg3} className="promoimg3"/>
              </div>
              <div className='promo-content'>
                <div className='promocontent1'>
                  <p>Headset T50RP MK3N</p>
                  <div className='promo-cost'>
                    <div>
                      <span className='redline'></span>
                      <span className='cutoffprice'>$150 -</span>
                    </div>
                    <div>
                      <span className='newprice'>$100</span>
                    </div>
                  </div>
                  <div className='promo-available'>
                    <span className='promoavailable1'>Available :</span>
                    <span className='promoavailable2'>25</span>
                  </div>
                  <div className='promo-sold'>
                    <span>25 items sold</span>
                  </div>
                </div>
                <div className='promocontent2'>
                  <div className='promo-btn'>
                      <img src={bag2} className='promobag' />
                      <p>Add to Cart</p>
                  </div>
                  <div className='promo-icon'>
                    <img src={heart} className='promo-heart'/>
                  </div>
                </div>
              </div>
              </Col>

              <Col md={3} className='promo-card2'>
              <div className='promo-img'>
              <img src={promoimg3} className="promoimg3"/>
              </div>
              <div className='promo-content'>
                <div className='promocontent1'>
                  <p>JPhone 15 Pro - Pink Rose</p>
                  <div className='promo-cost'>
                    <div>
                      <span className='redline'></span>
                      <span className='cutoffprice'>$1500 -</span>
                    </div>
                    <div>
                      <span className='newprice'>$1400</span>
                    </div>
                  </div>
                  <div className='promo-available'>
                    <span className='promoavailable1'>Available :</span>
                    <span className='promoavailable2'>99</span>
                  </div>
                  <div className='promo-sold'>
                    <span>1 items sold</span>
                  </div>
                </div>
                <div className='promocontent2'>
                  <div className='promo-btn'>
                      <img src={bag2} className='promobag' />
                      <p>Add to Cart</p>
                  </div>
                  <div className='promo-icon'>
                    <img src={heart} className='promo-heart'/>
                  </div>
                </div>
              </div>
              </Col>

              <Col md={3} className='promo-card3'>
              <div className='promo-img'>
              <img src={promoimg3} className="promoimg3"/>
              </div>
              <div className='promo-content'>
                <div className='promocontent1'>
                  <p>Mouse Garangs - Black</p>
                  <div className='promo-cost'>
                    <div>
                      <span className='redline'></span>
                      <span className='cutoffprice'>$300 -</span>
                    </div>
                    <div>
                      <span className='newprice'>$200</span>
                    </div>
                  </div>
                  <div className='promo-available'>
                    <span className='promoavailable1'>Available :</span>
                    <span className='promoavailable2'>100</span>
                  </div>
                  <div className='promo-sold'>
                    <span>400 items sold</span>
                  </div>
                </div>
                <div className='promocontent2'>
                  <div className='promo-btn'>
                      <img src={bag2} className='promobag' />
                      <p>Add to Cart</p>
                  </div>
                  <div className='promo-icon'>
                    <img src={heart} className='promo-heart'/>
                  </div>
                </div>
              </div>
              </Col>
            </Row>
        </Row>
    </Container>
    </>
  )
}

export default Promodeals