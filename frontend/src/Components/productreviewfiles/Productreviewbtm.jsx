import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import "../../assets/productreview.css";
import productrevector from "../../assets/productrevector.png"
import orngstar from "../../assets/orngstar.png"

function Productreviewbtm() {

     const navigate = useNavigate(); 
        
        const handleNavigateToDescript = () => {
        navigate('/detailproduct'); 
        };
        
        const handleNavigateToSpecs = () => {
        navigate('/productspecs'); 
        };

  return (
    <>
    <Container>
        <div className='productrev'>
            <div className='detailproductrev-sec2'>
            <Row>
                <Col md={4} style={{ padding: '0px' }}>
                    <div className='detailproductrev-sec21'>
                        <button className='buttons' onClick={handleNavigateToDescript}>
                            <p>Description</p>
                        </button>
                    </div>
                </Col>
                <Col md={4} style={{ padding: '0px' }}>
                    <div className='detailproductrev-sec22'>
                        <button className='buttons' onClick={handleNavigateToSpecs}>
                            <p>Spesification</p>
                        </button>
                    </div>
                </Col>
                <Col md={4} style={{ padding: '0px' }}>
                    <div className='detailproductrev-sec23'>
                        <p>Review</p>
                    </div>
                </Col>
            </Row>
            </div>
            <div className='productrev-sec2'>
                <div className='productrev-sec21'>
                    <div className='productrev-sec211'>
                        <div className='productrev-sec2111'>
                            <img src={productrevector} className='productrevector' />
                        </div>
                        <div className='productrev-sec2112'>
                            <div className='productrev-sec21121'>
                                <div className='sec211211'>
                                    <p>Luke Devis</p>
                                    <span>UK</span>
                                </div>
                                <div className='sec211212'>
                                    <img src={orngstar} />
                                    <img src={orngstar} />
                                    <img src={orngstar} />
                                    <img src={orngstar} />
                                    <img src={orngstar} />
                                    <span>5.0</span>
                                </div>
                            </div>
                        </div>
                        <div className='productrev-sec2113'>
                            <p>2024-07-05 12:00PM</p>
                        </div>
                    </div>
                    <div className='productrev-sec212'>
                        <p>Comment :</p>
                        <span>Hi , I'm so glad you like our products. 
                            Your best rating is our biggest support. 
                            Don't forget to share with your friends, 
                            family or relatives. Have a nice day, waiting
                            for your next order</span>
                    </div>
                </div>
                <div className='productrev-sec21'>
                    <div className='productrev-sec211'>
                        <div className='productrev-sec2111'>
                            <img src={productrevector} className='productrevector' />
                        </div>
                        <div className='productrev-sec2112'>
                            <div className='productrev-sec21121'>
                                <div className='sec211211'>
                                    <p>Luke Devis</p>
                                    <span>UK</span>
                                </div>
                                <div className='sec211212'>
                                    <img src={orngstar} />
                                    <img src={orngstar} />
                                    <img src={orngstar} />
                                    <img src={orngstar} />
                                    <img src={orngstar} />
                                    <span>5.0</span>
                                </div>
                            </div>
                        </div>
                        <div className='productrev-sec2113'>
                            <p>2024-07-05 12:00PM</p>
                        </div>
                    </div>
                    <div className='productrev-sec212'>
                        <p>Comment :</p>
                        <span>Hi , I'm so glad you like our products. 
                            Your best rating is our biggest support. 
                            Don't forget to share with your friends, 
                            family or relatives. Have a nice day, waiting
                            for your next order</span>
                    </div>
                </div>
                <div className='productrev-sec21'>
                    <div className='productrev-sec211'>
                        <div className='productrev-sec2111'>
                            <img src={productrevector} className='productrevector' />
                        </div>
                        <div className='productrev-sec2112'>
                            <div className='productrev-sec21121'>
                                <div className='sec211211'>
                                    <p>Luke Devis</p>
                                    <span>UK</span>
                                </div>
                                <div className='sec211212'>
                                    <img src={orngstar} />
                                    <img src={orngstar} />
                                    <img src={orngstar} />
                                    <img src={orngstar} />
                                    <img src={orngstar} />
                                    <span>5.0</span>
                                </div>
                            </div>
                        </div>
                        <div className='productrev-sec2113'>
                            <p>2024-07-05 12:00PM</p>
                        </div>
                    </div>
                    <div className='productrev-sec212'>
                        <p>Comment :</p>
                        <span>Hi , I'm so glad you like our products. 
                            Your best rating is our biggest support. 
                            Don't forget to share with your friends, 
                            family or relatives. Have a nice day, waiting
                            for your next order</span>
                    </div>
                </div>
                <div className='productrev-sec21'>
                    <div className='productrev-sec211'>
                        <div className='productrev-sec2111'>
                            <img src={productrevector} className='productrevector' />
                        </div>
                        <div className='productrev-sec2112'>
                            <div className='productrev-sec21121'>
                                <div className='sec211211'>
                                    <p>Luke Devis</p>
                                    <span>UK</span>
                                </div>
                                <div className='sec211212'>
                                    <img src={orngstar} />
                                    <img src={orngstar} />
                                    <img src={orngstar} />
                                    <img src={orngstar} />
                                    <img src={orngstar} />
                                    <span>5.0</span>
                                </div>
                            </div>
                        </div>
                        <div className='productrev-sec2113'>
                            <p>2024-07-05 12:00PM</p>
                        </div>
                    </div>
                    <div className='productrev-sec212'>
                        <p>Comment :</p>
                        <span>Hi , I'm so glad you like our products. 
                            Your best rating is our biggest support. 
                            Don't forget to share with your friends, 
                            family or relatives. Have a nice day, waiting
                            for your next order</span>
                    </div>
                </div>
                <div className='productrevbtn'>
                    <p>Load More</p>
                </div>
            </div>
        </div>
    </Container>
    </>
  )
}

export default Productreviewbtm