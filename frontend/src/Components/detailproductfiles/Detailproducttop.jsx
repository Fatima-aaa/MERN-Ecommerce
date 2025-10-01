import React from 'react'
import { useNavigate } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import "../../assets/detailproducttop.css";
import productimg1 from "../../assets/productimg1.png"
import productimg2 from "../../assets/productimg2.png"
import productimg3 from "../../assets/productimg3.png"
import productimg4 from "../../assets/productimg4.png"
import productimg5 from "../../assets/productimg5.png"
import orngstar    from "../../assets/orngstar.png"
import Vectorh from "../../assets/Vectorh.png"
import Vectorv from "../../assets/Vectorv.png"
import arrowdown from "../../assets/arrow-down.png"
import heart2 from "../../assets/heart2.svg"
import link from "../../assets/link.png"

function Detailproducttop() {

    const navigate = useNavigate(); 

            
    const handleAddToCart = () => {
        navigate('/cart');
    };
            
     const handleBuyNow = () => {
        navigate('/checkout');
    };

  return (
    <>
    <Container>
        <div className='breadscrumb'>
            <p>Shop</p>
            <span>/</span>
            <span>Computer</span>
            <span>/</span>
            <span>Axus</span>
            <span>/</span>
            <span>Axus Zens 123 Metalic Color Generation 10</span>
        </div>
        <div className='detailproducttop-sec1'>
            <Row className='g-5'>
                <Col md={6} style={{ margin: "0px"}}>
                <div className='detailproducttop-imgsec'>
                    <div className='detailproducttop-sec11'>
                        <img src={productimg1} className='productimg1' />
                    </div>
                    <div className='detailproducttop-sec12'>
                        <div className='detailproducttop-sec121'>
                            <img src={productimg2} className='productimg2'/>
                        </div>
                        <div className='detailproducttop-sec121'>
                            <img src={productimg3} className='productimg3'/>
                        </div>
                        <div className='detailproducttop-sec121'>
                            <img src={productimg4} className='productimg4'/>
                        </div>
                        <div className='detailproducttop-sec121'>
                            <img src={productimg5} className='productimg5'/>
                        </div>
                    </div>
                </div>
                </Col>
                <Col md={6} style={{ margin: "0px" }}>
                <div className='detailproducttop-right'>
                    <div className='detailproduct-right1'>
                        <p className='detailproduct-right11'>
                        Axus Zens 123 Metalic Color I5  Ryzin Generation 10 16” FHD Laptop
                        </p>
                        <div className='detailproduct-right12'>
                            <span className='detailproduct-right121'>
                                 $100.00
                            </span>
                            <span className='detailproduct-right122'>
                                 $150.00
                            </span>
                        </div>
                        <div className='detailproduct-right13'>
                            <div className='detailproduct-right131'>
                                <img src={orngstar} className='orngstar' />
                                <span className='detailproduct-right1311'>5.0</span>
                            </div>
                            <p className='detailproduct-right132'>20 Reviews</p>
                        </div>
                        <div className='detailproduct-right14'>
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                               Etiam sed aliquet dui. Donec maximus, magna id imperdiet 
                               sodales, risus elit varius enim... <span>See More</span></p>
                        </div>
                    </div>
                    <div className='btmline'></div>
                    <div className='detailproduct-right2'>
                        <div className='detailproduct-right21'>
                            <p>SKU :</p>
                            <span>HJ-3123IL</span>
                        </div>
                        <div className='detailproduct-right22'>
                            <p>Category :</p>
                            <span>Computer, Laptop</span>
                        </div>
                        <div className='detailproduct-right23'>
                            <p>Tags :</p>
                            <span>Bluetooth, Laptop, Monitor, Speaker</span>
                        </div>
                    </div>
                    <div className='btmline'></div>
                    <div className='detailproduct-right3'>
                        <div className='detailproduct-right31'>
                            <p className='detailproduct-right311'>Quantity :</p>
                            <div className='detailproduct-right312'>
                                <div className='detailproduct-right3121'>
                                    <button className='negbtn'>
                                        <img src={Vectorh} className='vectorh' />
                                    </button>
                                    <input type='text' placeholder='1' className='inputbtn'/>
                                    <button className='posbtn'>
                                        <img src={Vectorv} className='vectorv' />
                                        <img src={Vectorh} className='vectorh' />
                                    </button>
                                </div>
                                <div className='detailproduct-right3122'>
                                   <p>Total :</p>
                                   <span>$100.00</span>
                                </div>
                            </div>
                        </div>
                        <div className='detailproduct-right32'>
                            <p className='detailproduct-right321'>
                                Shipping Method :
                            </p>
                            <div className='detailproduct-right322'>
                                <div className='detailproduct-right3221'>
                                    <span>Normal Delivery</span>
                                    <img src={arrowdown} className='arrowdwnn' />
                                </div>
                                <div className='detailproduct-right3222'>
                                    <div className='detailproduct-right32221'>
                                        <p>
                                            Deliver to :
                                        </p>
                                        <span>
                                            London, Britania Raya
                                        </span>
                                    </div>
                                    <img src={arrowdown} className='arrowdwnn' />
                                </div>
                            </div>
                            <span className='detailproduct-right323'>
                                Estimation 3-5 days delivery ( $5 - $10 estimated shipping cost )
                            </span>
                        </div>
                    </div>
                    <div className='btmline'></div>
                    <div className='detailproduct-right4'>
                        <div className='detailproduct-right41'>
                            <img src={heart2} />
                        </div>
                        <div className='detailproduct-right42'>
                            <img src={link} />
                        </div>
                        <div className='detailproduct-right43'>
                            <button className='buttons' onClick={handleAddToCart}>
                                <p>Add to Cart</p>
                            </button>
                        </div>
                        <div className='detailproduct-right44'>
                            <button className='buttons' onClick={handleBuyNow}>
                                <p>Buy Now</p>
                            </button>
                        </div>
                    </div>
                </div>
                </Col>
            </Row>
        </div>
    </Container>
    </>
  )
}

export default Detailproducttop