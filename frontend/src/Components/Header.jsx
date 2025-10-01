import React, { useState, useEffect } from "react";  
import { Link } from 'react-router-dom';  
import 'bootstrap/dist/css/bootstrap.min.css';   
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import "../assets/header.css"; 
import Logo from '../assets/Logo.svg';
import search from '../assets/search.png';
import favourite from '../assets/heart.svg';
import checkout from '../assets/bag-2.svg';
import user from '../assets/profile-circle.svg';
import phone from '../assets/call-calling.svg';
import arrow from '../assets/arrow-down.png';
import menu from '../assets/menu.svg';
import About from "./About";
import Allproduct from "./Allproduct";
import Contact from "./Contact";


function Header() {

  return (
    <>
      <Container>
      <div className="section1">
        <Row>
          <Col md={2} className="custom-col">
          <div className="contact-info">
          <a href="#" className="icon-wrapper">
          <img src={phone} className="phone-img"/>
          </a>
          <p className="phone-no">+065654655842</p>
          </div>
          </Col>
          <Col md={7} className="custom-col">
            <p className="top-info">30% OFF ALL ELECTRONIC PRODUCTS! SPECIAL THIS MONTH. CODE :<span>JKR123</span> </p>
          </Col>
          <Col md={3} className="custom-col">
          <div className="dropdown-group">

          <div class="dropdown">
          <a href="#" class="dropdown-link">
          English
          <img src={arrow} className="dropdown-img"/>
          </a>
          <ul class="dropdown-list">
          <li><a href="#">Option 1</a></li>
          <li><a href="#">Option 2</a></li>
          <li><a href="#">Option 3</a></li>
          <li><a href="#">Option 4</a></li>
          </ul>
          </div>

          <div class="dropdown">
          <a href="#" class="dropdown-link">
          USD
          <img src={arrow} className="dropdown-img"/>
          </a>
          <ul class="dropdown-list">
          <li><a href="#">Option 1</a></li>
          <li><a href="#">Option 2</a></li>
          <li><a href="#">Option 3</a></li>
          <li><a href="#">Option 4</a></li>
          </ul>
          </div>

          <div class="dropdown">
          <a href="#" class="dropdown-link">
          Setting
          <img src={arrow} className="dropdown-img"/>
          </a>
          <ul class="dropdown-list">
          <li><a href="#">Option 1</a></li>
          <li><a href="#">Option 2</a></li>
          <li><a href="#">Option 3</a></li>
          <li><a href="#">Option 4</a></li>
          </ul>
          </div>

          </div>
          </Col>
        </Row>
        </div>

        <div className="section2">
          <Row>
            <Col md={3} className="custom-col" >
            <div className="yellow-menu {/*dropdown*/}">
            <div className="yellow-menu-group">
            <a href="/" class="dropdown-link">
            <img src={menu} className="yellow-menu-img"/>
            <ul class="dropdown-list">
            <li><a href="#">Option 1</a></li>
            <li><a href="#">Option 2</a></li>
            <li><a href="#">Option 3</a></li>
            <li><a href="#">Option 4</a></li>
            </ul>
            </a>
            <p>All Category</p>
            </div>
            </div>
            </Col>
            <Col md={6} className="custom-col">
            <ul className="navlist">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/allproduct">Shop</Link></li>
                <li><Link to="/blog">Blog</Link></li>
                <li><Link to="/contact">Contact</Link></li>
            </ul>
            </Col>
            <Col md={3} className="custom-col">
            <div className="icons">
            <a href="#" className="icon-wrapper">
            <img src={favourite} className="nav-icons"/>
            <div className="notification-circle">5</div>
            </a>
            <a href="#" className="icon-wrapper">
            <img src={checkout} className="nav-icons"/>
            <div className="notification-circle">10</div>
            </a>
            <a href="/Signup" className="icon-wrapper">
            <img src={user} className="nav-icons"/>
            </a>
            </div>
            </Col>
          </Row>
        </div>

        <div className="section3">
          <Row className="gx-5">
            <Col md={3} className="custom-col">
            <a href="/">
            <img src={Logo} className="logo"/>
            </a>
            </Col>
            <Col md={7} className="custom-col">
            <div className="search-bar-container">
            <input 
            type="text" 
            placeholder="Search..." 
            className="search-input"
            />
            </div>
            </Col>
            <Col md={2} className="custom-col">
            <button className="search-button">
            <a href="#">
            <img src={search} className="srch-logo"/>
            </a>
            Search</button>
            </Col>
          </Row> 
        </div>

      </Container>    
    </>
  )
}

export default Header