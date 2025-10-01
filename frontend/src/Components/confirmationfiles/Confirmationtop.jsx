import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import "../../assets/carttop.css";
import "../../assets/checkouttop.css"
import "../../assets/confirmationtop.css"
import greenmark from "../../assets/greenmark.png"

function Confirmationtop() {
  return (
    <>
    <Container>
        <div className='confirmationtop'>
            <div className='carttop-title'>
                <p>Confirmation</p>
            </div>
            <div className='cart-progress'>
                <div className='confirmation-progress1'>
                    <div className='checkout-progress11'>
                        <span>1</span>
                    </div>
                    <div className='checkout-progress12'>
                        <p>Shopping Cart</p>
                        <span>Organize Your List of items</span>
                    </div>
                </div>
                <div className='confirmation-progress2'>
                <div className='checkout-progress21'>
                        <span>2</span>
                    </div>
                    <div className='checkout-progress22'>
                        <p>Shipping & Checkout</p>
                        <span>Examine Your List of Items.</span>
                    </div>
                </div>
                <div className='confirmation-progress3'>
                <div className='checkout-progress31'>
                        <span>3</span>
                    </div>
                    <div className='checkout-progress32'>
                        <p>Confirmation</p>
                        <span>Examine and Send in Your Order.</span>
                    </div>
                </div>
            </div>
            <div className='confirmation-sec1'>
                <div className='confirmation-sec11'>
                    <div className='confirmation-sec111'>
                        <img src={greenmark} className='greenmark' />
                    </div>
                    <div className='confirmation-sec112'>
                        <p className='confirmation-sec1121'>Your Order Has Been Fulfilled</p>
                        <p className='confirmation-sec1122'>I’m grateful. We have received your order.</p>
                    </div>
                </div>
                <div className='confirmation-sec12'>
                    <div className='confirmation-sec121'>
                        <p>Order Details</p>
                    </div>
                    <div className='cart-line'></div>
                    <div className='confirmation-sec122'>
                        <p className='confirmation-sec1221'>
                            Item Name
                        </p>
                        <p className='confirmation-sec1222'>
                        Axus Zens 123 Metalic Color I5  Ryzin Generation 10 16” FHD Laptop
                        </p>
                    </div>
                    <div className='confirmation-sec123'>
                        <p className='confirmation-sec1221'>
                        Subtotal
                        </p>
                        <p className='confirmation-sec1222'>
                        &100.00
                        </p>
                    </div>
                    <div className='confirmation-sec124'>
                        <p className='confirmation-sec1221'>
                        Delivery Charge
                        </p>
                        <p className='confirmation-sec1222'>
                        &10.00
                        </p>
                    </div>
                    <div className='confirmation-sec125'>
                        <p className='confirmation-sec1221'>
                        Total
                        </p>
                        <p className='confirmation-sec1222'>
                        &110.00
                        </p>
                    </div>
                    <div className='cart-line'></div>
                    <div className='confirmation-sec126'>
                        <p className='confirmation-sec1221'>
                        Name
                        </p>
                        <p className='confirmation-sec1222'>
                        Martin Paez
                        </p>
                    </div>
                    <div className='confirmation-sec127'>
                        <p className='confirmation-sec1221'>
                        Address
                        </p>
                        <p className='confirmation-sec1222'>
                        12334 London, Britania Raya
                        </p>
                    </div>
                    <button className='confirmation-sec128'>
                        <p>Track Your Order</p>
                    </button>
                </div>
            </div>
        </div>
    </Container>
    </>
  )
}

export default Confirmationtop