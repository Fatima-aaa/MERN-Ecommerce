import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import "../../assets/carttop.css";
import trash from "../../assets/trash.png"

function Carttop() {

    const navigate = useNavigate(); 
        
    const handleNavigateToCheck = () => {
    navigate('/checkout'); 
    }; 

  return (
    <>
    <Container>
        <div className='carttop'>
            <div className='carttop-title'>
                <p>Cart</p>
            </div>
            <div className='cart-progress'>
                <div className='cart-progress1'>
                    <div className='cart-progress11'>
                        <span>1</span>
                    </div>
                    <div className='cart-progress12'>
                        <p>Shopping Cart</p>
                        <span>Organize Your List of items</span>
                    </div>
                </div>
                <div className='cart-progress2'>
                <div className='cart-progress21'>
                        <span>2</span>
                    </div>
                    <div className='cart-progress22'>
                        <p>Shipping & Checkout</p>
                        <span>Examine Your List of Items.</span>
                    </div>
                </div>
                <div className='cart-progress3'>
                <div className='cart-progress31'>
                        <span>3</span>
                    </div>
                    <div className='cart-progress32'>
                        <p>Confirmation</p>
                        <span>Examine and Send in Your Order.</span>
                    </div>
                </div>
            </div>
            <div className='cart-sec3'>
                <Row className="gx-3">
                    <Col md={8}>
                        <div className='cart-sec31'>
                            <div className='cart-sec311'>
                                <Row className="gx-5">
                                    <Col md={6}>
                                        <p>Product Details</p>
                                    </Col>
                                    <Col md={2}>
                                        <p>Price</p>
                                    </Col>
                                    <Col md={1}>
                                        <p className='qty'>QTY</p>
                                    </Col>
                                    <Col md={3}>
                                        <p className='subtotal'>Subtotal</p>
                                    </Col>
                                </Row>
                            </div>
                            <div className='cart-line'></div>
                            <div className='cart-sec312'>
                                <Row>
                                    <Col md={6}>
                                        <div className='cart-wrap312'>
                                        <div className='cart-sec3121'>

                                        </div>
                                        <div className='cart-sec3122'>
                                            <p>Axus Zens 123 Metalic Color I5  
                                            Ryzin Generation 10 16” FHD Laptop</p>
                                        </div>
                                        </div>
                                    </Col>
                                    <Col md={2}>
                                        <p className='cart-3123'>$100.00</p>
                                    </Col>
                                    <Col md={1}>
                                        <p className='cart-3124'>1</p>
                                    </Col>
                                    <Col md={2}>
                                        <p className='cart-3125'>$100.00</p>
                                    </Col>
                                    <Col md={1}>
                                        <img src={trash} className='trash'/>
                                    </Col>
                                </Row>
                            </div>
                        </div>
                    </Col>
                    <Col md={4}>
                        <div className='cart-sec32'>
                            <div className='cart-sec321'>
                                <p>Total Cart</p>
                            </div>
                            <div className='cart-line'></div>
                            <div className='cart-sec322'>
                                <div className='cart-sec3221'>
                                    <p>Subtotal</p>
                                    <p>&100.00</p>
                                </div>
                                <div className='cart-sec3222'>
                                    <p>Delivery Charge</p>
                                    <p>&10.00</p>
                                </div>
                            </div>
                            <div className='cart-line'></div>
                            <div className='cart-sec323'>
                                <p>Total</p>
                                <p>&110.00</p>
                            </div>
                            <div className='cart-line'></div>
                            <div className='cart-sec324'>
                                <p>Name</p>
                                <p>Martin Paez</p>
                            </div>
                            <div className='cart-sec325'>
                                <p>Address</p>
                                <p>12334 London, Britania Raya</p>
                            </div>
                            <div className='cart-sec326'>
                                <button className='buttons' onClick={handleNavigateToCheck}><p>Checkout</p></button>  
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

export default Carttop