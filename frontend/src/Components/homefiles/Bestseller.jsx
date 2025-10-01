import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import "../../assets/bestseller.css";
import bsellerimg from "../../assets/bsellerimg.png"
import vector from "../../assets/Vector.png" 
import vector2 from "../../assets/Vectorrgt.png"
import arrowrgt from "../../assets/arrow-rgt.svg"
import bsellerimg2 from "../../assets/bsellerimg2.png"

function Bestseller() {
  return (
    <>
    <Container>
        <Row>
        <div className='bestseller'>

            <Row>
            <div className='b-seller-sec1'>
                <Col md={5}>
                <div className='b-seller-span1'>
                    <p>Best Seller by Category</p>
                </div>
                </Col>
                <Col md={2}>
                <div className='b-seller-span2'>
                    <span>View All</span>
                    <a href="#">
                    <img src={arrowrgt} className="arrowrgt"/>
                    </a> 
                </div>
                </Col>
            </div>
            <Row>
            <div className='b-seller-sec2'>
                <Col md={3}>
                <div className='bseller-category1'>
                    <div className='bseller-img2'>
                        <div className='bseller-img11'>
                            <img src={bsellerimg} className='bseller-img111'/>
                        </div>
                        <div className='bseller-img12'>
                            <p>LAPTOP, NOTEBOOK AND MORE</p>
                            <div className='bseller-btn'>
                                <span>Shop Now</span>
                                <img src={vector} />
                                <img src={vector2} className='vector2'/>
                            </div>
                        </div>
                    </div>
                    <div className='bseller-img1'>
                    <div className='bseller-img11'>
                            <img src={bsellerimg} className='bseller-img111'/>
                        </div>
                        <div className='bseller-img12'>
                            <p>CATCH BIG DEALS ON THE CONSOLES</p>
                            <div className='bseller-btn'>
                                <span>Shop Now</span>
                                <img src={vector} />
                                <img src={vector2} className='vector2'/>
                            </div>
                        </div>
                    </div>
                </div>    
                </Col>
                <Col md={3}>
                <div className='bseller-category1'>
                    <div className='bseller-img2'>
                    <div className='bseller-img11'>
                            <img src={bsellerimg} className='bseller-img111'/>
                        </div>
                        <div className='bseller-img12'>
                            <p>JAPPLE SMART WATCH SERIES 9</p>
                            <div className='bseller-btn'>
                                <span>Shop Now</span>
                                <img src={vector} />
                                <img src={vector2} className='vector2'/>
                            </div>
                        </div>
                    </div>
                    <div className='bseller-img1'>
                    <div className='bseller-img11'>
                            <img src={bsellerimg} className='bseller-img111'/>
                        </div>
                        <div className='bseller-img12'>
                            <p>ACTION CAMERAS WITH 4K HQ</p>
                            <div className='bseller-btn'>
                                <span>Shop Now</span>
                                <img src={vector} />
                                <img src={vector2} className='vector2'/>
                            </div>
                        </div>
                    </div>
                </div>    
                </Col>
                <Col md={5}>
                <div className='bseller-category3'>
                    <div className='bseller-img5'>
                        <div className='bseller-img51'>
                            <div className='bseller-img511'>
                            <span>New Arrivals</span>
                            <p>Make Your life Easier & Stylish</p>
                            </div>
                            <div className='bseller-img52'>
                            <p>Buy Now</p>
                            </div>
                        </div>
                    </div>
                </div>   
                </Col>
            </div>
            </Row>
            </Row>
            

        </div>
        </Row>
    </Container>
    </>
  )
}

export default Bestseller