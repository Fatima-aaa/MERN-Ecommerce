import React from 'react'
import { useNavigate } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import "../../assets/detailproductbtm.css";
import circle from "../../assets/green-round.png"
import tick from "../../assets/green-tick.png"
import play from "../../assets/play.png"

function Detailproductbtm() {

    const navigate = useNavigate(); 

    const handleNavigateToSpecs = () => {
    navigate('/productspecs'); 
    };

    const handleNavigateToReview = () => {
        navigate('/productreview'); 
        };

  return (
    <>
    <Container>
        <div className='detailproduct-sec2'>
            <Row>
                <Col md={4} style={{ padding: '0px' }}>
                    <div className='detailproduct-sec21'>
                        <p>Description</p>
                    </div>
                </Col>
                <Col md={4} style={{ padding: '0px' }}>
                    <div className='detailproduct-sec22'>
                        <button className='buttons' onClick={handleNavigateToSpecs}>
                            <p>Spesification</p>
                        </button>
                    </div>
                </Col>
                <Col md={4} style={{ padding: '0px' }}>
                    <div className='detailproduct-sec23'>
                        <button className='buttons' onClick={handleNavigateToReview}>
                            <p>Review</p>
                        </button>
                    </div>
                </Col>
            </Row>
        </div>
        <div className='detailproduct-sec3'>
            <div className='detailproduct-sec31'>
                <div className='detailproduct-sec311'>
                    <img src={circle} className='circle' />
                    <img src={tick} className='tick' />
                </div>
                <p>Ultra-Slim Design</p>
            </div>
            <div className='detailproduct-sec31'>
                <div className='detailproduct-sec311'>
                    <img src={circle} className='circle' />
                    <img src={tick} className='tick' />
                </div>
                <p>High-Performance Processor</p>
            </div>
            <div className='detailproduct-sec31'>
                <div className='detailproduct-sec311'>
                    <img src={circle} className='circle' />
                    <img src={tick} className='tick' />
                </div>
                <p>Vivid Display</p>
            </div>
            <div className='detailproduct-sec31'>
                <div className='detailproduct-sec311'>
                    <img src={circle} className='circle' />
                    <img src={tick} className='tick' />
                </div>
                <p>Advanced Graphics</p>
            </div>
            <div className='detailproduct-sec31'>
                <div className='detailproduct-sec311'>
                    <img src={circle} className='circle' />
                    <img src={tick} className='tick' />
                </div>
                <p>Ample Storage and Memory</p>
            </div>
            <div className='detailproduct-sec31'>
                <div className='detailproduct-sec311'>
                    <img src={circle} className='circle' />
                    <img src={tick} className='tick' />
                </div>
                <p>All-Day Battery Life</p>
            </div>
            <div className='detailproduct-sec31'>
                <div className='detailproduct-sec311'>
                    <img src={circle} className='circle' />
                    <img src={tick} className='tick' />
                </div>
                <p>Cutting-Edge Connectivity</p>
            </div>
            <div className='detailproduct-sec31'>
                <div className='detailproduct-sec311'>
                    <img src={circle} className='circle' />
                    <img src={tick} className='tick' />
                </div>
                <p>Enhanced Audio Experience</p>
            </div>
        </div>
        <div className='detailproduct-sec4'>
            <p className='video'>Video :</p>
            <div className='detailproduct-video'>
                <div className='detailproduct-video1'>
                    <p className='detailproduct-video11'>
                    AXUS
                    </p>
                    <p className='detailproduct-video12'>
                    Imagination and creativity with optimizing modern processors.
                    </p>
                </div>
                <div className='detailproduct-video2'>
                    <img src={play} className='play2'/>
                </div>
            </div>
        </div>

    </Container>
    </>
  )
}

export default Detailproductbtm