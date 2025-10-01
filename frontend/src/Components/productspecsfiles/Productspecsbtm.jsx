import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import "../../assets/productspecsbtm.css";
import eye from "../../assets/eye.png"

function Productspecsbtm() {

     const navigate = useNavigate(); 
    
        const handleNavigateToDescript = () => {
        navigate('/detailproduct'); 
        };
    
        const handleNavigateToReview = () => {
            navigate('/productreview'); 
        };

  return (
    <>
    <Container>
        <div className='productspecs'>
            <div className='detailproductspecs-sec2'>
            <Row>
                <Col md={4} style={{ padding: '0px' }}>
                    <div className='detailproductspecs-sec21'>
                        <button className='buttons' onClick={handleNavigateToDescript}>
                            <p>Description</p>
                        </button>
                    </div>
                </Col>
                <Col md={4} style={{ padding: '0px' }}>
                    <div className='detailproductspecs-sec22'>
                        <p>Spesification</p>
                    </div>
                </Col>
                <Col md={4} style={{ padding: '0px' }}>
                    <div className='detailproductspecs-sec23'>
                        <button className='buttons' onClick={handleNavigateToReview}>
                            <p>Review</p>
                        </button>
                    </div>
                </Col>
            </Row>
            </div>
            <div className='productspecs-sec2'>
                <div className='productspecs-sec2div'>
                    <p className='p1' >Platform :</p>
                    <span>Notebook</span>
                </div>
                <div className='productspecs-sec2div'>
                    <p className='p2'>Type Prosesor :</p>
                    <span>Bintel Core i3</span>
                </div>
                <div className='productspecs-sec2div'>
                    <p className='p3'>Processor Onboard :</p>
                    <span>Intel Core i3-1215U Processor (10M Cache, 3.30 GHz Base)</span>
                </div>
                <div className='productspecs-sec2div'>
                    <p className='p4'>Storage Capacity :</p>
                    <span>256 GB SSD</span>
                </div>
                <div className='productspecs-sec2div'>
                    <p className='p5'>Standard Memory :</p>
                    <span>8GB DDR4</span>
                </div>
                <div className='productspecs-sec2div'>
                    <p className='p6'>Graphics Type :</p>
                    <span>Intel Xe Graphics</span>
                </div>
                <div className='productspecs-sec2div'>
                    <p className='p7'>Screen Size :</p>
                    <span>14 Inch</span>
                </div>
                <div className='productspecs-sec2div'>
                    <p className='p8'>Screen Resolution :</p>
                    <span>HD 1366 x 768</span>
                </div>
                <div className='productspecs-sec2div'>
                    <p className='p9'>Screen Type :</p>
                    <span>Anti-Glare Display </span>
                </div>
                <div className='productspecs-sec2div'>
                    <p className='p10'>Touchscreen :</p>
                    <span>No</span>
                </div>
                <div className='productspecs-sec2div'>
                    <p className='p11'>Wireless Network Type :</p>
                    <span>Integrated</span>
                </div>
                <div className='productspecs-sec2div'>
                    <p className='p12'>Wireless Bluetooth :</p>
                    <span>Bluetooth 5.2</span>
                </div>
                <div className='productspecs-sec2div'>
                    <p className='p13'>Keyboard :</p>
                    <span>Full-size island-style keyboard</span>
                </div>
                <div className='productspecs-sec2div'>
                    <p className='p14'>Audio :</p>
                    <span>Integrated</span>
                </div>
                <div className='productspecs-sec2div'>
                    <p className='p15'>Speaker :</p>
                    <span>Dual speakers</span>
                </div>
                <div className='productspecs-sec2div'>
                    <p className='p16'>Camera :</p>
                    <span>Dark Ash Silver Plastic with HD Webcam + TNR ID</span>
                </div>
                <div className='productspecs-sec2div'>
                    <p className='p17'>Battery :</p>
                    <span>3 Cell</span>
                </div>
                <div className='productspecs-sec2div'>
                    <p className='p18'>Battery Life :</p>
                    <span>41 Wh Li-ion</span>
                </div>
                <div className='productspecs-sec2div'>
                    <p className='p19'>Dimensions (W x D x H) :</p>
                    <span>32.4 x 22.59 x 1.99 cm</span>
                </div>
                <div className='productspecs-sec2div'>
                    <p className='p20'>Power :</p>
                    <span>45W AC Adapter</span>
                </div>
                <div className='productspecs-sec2div'>
                    <p className='p21'>Product Weight :</p>
                    <span>Starting at 1.47 kg</span>
                </div>
            </div>
            <div className='productspecsline2'></div>
        </div>
    </Container>
    </>
  )
}

export default Productspecsbtm