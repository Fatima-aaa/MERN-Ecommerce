import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import "../../assets/carttop.css";
import "../../assets/checkouttop.css"
import trash from "../../assets/trash.png"


function Checkouttop() {

     const navigate = useNavigate(); 
            
            const handleNavigateToConfirm = () => {
            navigate('/confirmation'); 
            };

  return (
    <Container>
        <div className='checkouttop'>
            <div className='carttop-title'>
                <p>Checkout</p>
            </div>
            <div className='cart-progress'>
                <div className='checkout-progress1'>
                    <div className='checkout-progress11'>
                        <span>1</span>
                    </div>
                    <div className='checkout-progress12'>
                        <p>Shopping Cart</p>
                        <span>Organize Your List of items</span>
                    </div>
                </div>
                <div className='checkout-progress2'>
                <div className='checkout-progress21'>
                        <span>2</span>
                    </div>
                    <div className='checkout-progress22'>
                        <p>Shipping & Checkout</p>
                        <span>Examine Your List of Items.</span>
                    </div>
                </div>
                <div className='checkout-progress3'>
                <div className='checkout-progress31'>
                        <span>3</span>
                    </div>
                    <div className='checkout-progress32'>
                        <p>Confirmation</p>
                        <span>Examine and Send in Your Order.</span>
                    </div>
                </div>
            </div>
            <div className='cart-sec3'>
                <Row className='gx-3'>
                    <Col md={8}>
                        <div className='cart-sec31'>
                            <div className='cart-sec311'>
                                <p>Billing Details</p>
                            </div>
                            <div className='cart-line'></div>
                            <div className='cart-sec312'>
                                <input type="text" placeholder="First Name" class="cart-input" />
                                <input type="text" placeholder="Last Name" class="cart-input" />
                            </div>
                            <div className='cart-sec313'>
                                <input type="text" placeholder='Address' class="cart-input2" />
                            </div>
                            <div className='cart-sec314'>
                                <input type="text" placeholder="Town/City" class="cart-input" />
                                <input type="text" placeholder="Postcode/ZIP" class="cart-input" />
                            </div>
                            <div className='cart-sec315'>
                                <input type="text" placeholder="Phone" class="cart-input" />
                                <input type="email" placeholder="Email" class="cart-input" />
                            </div>
                            <div className='cart-line'></div>
                            <div className='cart-sec316'>
                            <button className='cart-sec3161'>
                                <p>Save</p>
                            </button>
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
                            <div className='cart-line'></div>
                            <div className='cart-sec327'>
                                <input type="radio" id="option1" name="options" value="Option 1" />
                                <label for="option1">Direct Bank Transfer</label>
                            </div>
                            <div className='cart-sec327'>
                                <input type="radio" id="option1" name="options" value="Option 1" />
                                <label for="option1">Check Payments</label>
                            </div>
                            <div className='cart-sec327'>
                                <input type="radio" id="option1" name="options" value="Option 1" />
                                <label for="option1">Card Payment</label>
                            </div>
                            <div className='cart-sec238'>
                                <p>In Additional To The Uses Listed in Our <span>Privacy Policy
                                   </span>, Your Personal Information Will Be Utilized
                                   to Fulfill Your Order and Enhance Your Online Experience.</p>
                            </div>
                            <div className='cart-sec326'>
                                <button className='buttons' onClick={handleNavigateToConfirm}><p>Checkout</p></button>  
                            </div>
                        </div>
                    </Col>
                </Row>
            </div>
        </div>
    </Container>
  )
}

export default Checkouttop