import React from 'react'
import Container from 'react-bootstrap/Container';
import "../../assets/contacttop.css";

function Contacttop() {
  return (
    <>
    <Container>
      <div className='contacttop'>
        <div className='contacttop-sec1'>
          <p>Contact Us</p>
        </div>
        <div className='contacttop-sec2'>
          <p className='contacttop-p1'>
          Leave a Message
          </p>
          <div className='yellowline'></div>
          <p className='contacttop-p2'>
          If you have any questions please send us a message
          using the adjacent form and we will get back to you 
          as soon as possible
          </p>
            <div className='contacttop-iput1'>
              <input class="name" type="text" placeholder="Name" />
              <input class="email" type="email" placeholder="Email" />
            </div>
            <div className='contacttop-iput1'>
              <input class="address" type="text" placeholder="Address" />
              <input class="phoneno" type="text" placeholder="Phone Number" />
            </div>
            <div className='contacttop-iput2'>
              <textarea class="message" type="text" placeholder="Message" />
            </div>
        </div>
      </div>
    </Container>
    </>
  )
}

export default Contacttop