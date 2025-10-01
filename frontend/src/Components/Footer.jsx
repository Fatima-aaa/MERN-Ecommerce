import React, { useState, useEffect } from "react";   
import 'bootstrap/dist/css/bootstrap.min.css';   
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import "../assets/footer.css";
import Logo from '../assets/Logowhite.svg';
import linkedin from '../assets/Linkedin.svg';
import instagram from '../assets/Instagram.svg';
import facebook from '../assets/Facebook.svg';



function Footer (){
    return (
        <>
            <Container>
                <div className="footer">
                    <div className="content">
                        <div className="footer1">
                            <div className="ecom">
                                <a href="#">
                                <img src={Logo} className="logowhite"/>
                                </a>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                                 Curabitur at congue risus. Sed commodo dapibus urna eget malesuada.
                                 Suspendisse sed lectus ex. </p>
                                 <div className="social-media">
                                 <a href="#">
                                 <img src={linkedin} className="social-logo"/>
                                 </a>
                                 <a href="#">
                                 <img src={facebook} className="social-logo"/>
                                 </a>
                                 <a href="#">
                                 <img src={instagram} className="social-logo"/>
                                 </a>
                                 </div>
                            </div>
                            <div className="shop">
                                <p>shop</p>
                                <ul class="shop-list">
                                <li>Gaming</li>
                                <li>Computer</li>
                                <li>Laptop</li>
                                <li>Handphone</li>
                                <li>Accessories</li>
                                </ul>
                            </div>
                            <div className="services">
                                <p>Services</p>
                                <ul class="services-list">
                                <li>Shop</li>
                                <li>Service Device</li>
                                <li>Training</li>
                                <li>Business</li>
                                </ul>
                            </div>
                            <div className="contact">
                                <p>Contact</p>
                                <ul class="contact-list">
                                <li>+6231273723463</li>
                                <li>admin@qomarket.xom</li>
                                </ul>
                            </div>
                        </div>
                        <div className="divider">
                        </div>
                        <div className="footer2">
                            <p>
                            © qommartket.xom. All rights reserved
                            </p>
                            <p className="terms">
                            Term & Condition
                            </p>
                        </div>
                    </div>
                </div>
            </Container>

        </>
 )
}
export default Footer