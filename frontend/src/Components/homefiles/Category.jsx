import React from 'react'
import "../../assets/category.css";
import catimg1 from "../../assets/catimg1.png"
import catimg2 from "../../assets/catimg2.png"
import catimg3 from "../../assets/catimg3.png"
import catimg4 from "../../assets/catimg4.png"
import catimg5 from "../../assets/catimg5.png"
import catimg6 from "../../assets/catimg6.png"
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function Category() {
  return (
    <>
    <Container>
    <Row>
    <div className='category'>   
        <Col md={2} className='category-box'>
            <a href="#">
            <img src={catimg1} className="catimg"/>
            </a>
            <p>Gaming</p>  
        </Col>
        <Col md={2} className='category-box'>
        <a href="#">
            <img src={catimg2} className="catimg"/>
            </a>
            <p>Smartphone</p>
        </Col>
        <Col md={2} className='category-box'>
        <a href="#">
            <img src={catimg3} className="catimg"/>
            </a>
            <p>Laptop</p>
        </Col>
        <Col md={2} className='category-box'>
        <a href="#">
            <img src={catimg4} className="catimg"/>
            </a>
            <p>TV</p>
        </Col>
        <Col md={2} className='category-box'>
        <a href="#">
            <img src={catimg5} className="catimg"/>
            </a>
            <p>Camera</p>
        </Col>
        <Col md={2} className='category-box'>
        <a href="#">
            <img src={catimg6} className="catimg"/>
            </a>
            <p>More</p>
        </Col>
    </div>     
    </Row>
    </Container>
    </>
  )
}

export default Category