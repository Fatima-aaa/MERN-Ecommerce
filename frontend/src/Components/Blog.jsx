import React from 'react'
import { useNavigate } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import "../assets/blog.css"

function Blog() {

    const navigate = useNavigate();

    const handleReadMoreClick = () => {
      navigate('/blogdetail'); 
    };

  return (
    <>
    <Container>
        <div className='blog'>
            <div className='bloghead'>
                <p>Blog</p>
            </div>
            <div className='bloglist'>
                <Row className='g-5'>
                    <Col md={4}>
                        <div className='blog-sec1'>
                            <div className='blog-sec11'>

                            </div>
                            <div className='blog-sec12'>
                                <div className='blog-sec121'>
                                    <span>08 June 2024</span>
                                    <div  className='ellipse'></div>
                                    <span>Rodrigo</span>
                                </div>
                                <div className='blog-sec122'>
                                   <p className='blog-sec1221'>TI gets $4.6bn in Chips Act funding</p>
                                   <p className='blog-sec1222'>Lorem ipsum dolor sit amet,
                                     consectetur adipiscing elit. Etiam interdum ultrices
                                      velit, in facilisis nisl luctus a. Donec felis ipsum, 
                                      eleifend lacinia fringilla sit amet, dictum eu...</p>
                                </div>
                            </div>
                            <div className='blog-sec13'>
                                <button className='buttons' onClick={handleReadMoreClick}>
                                    <p>Read More</p>
                                </button>
                            </div>
                        </div>
                    </Col>
                    <Col md={4}>
                        <div className='blog-sec1'>
                            <div className='blog-sec11'>

                            </div>
                            <div className='blog-sec12'>
                                <div className='blog-sec121'>
                                    <span>08 June 2024</span>
                                    <div  className='ellipse'></div>
                                    <span>Rodrigo</span>
                                </div>
                                <div className='blog-sec122'>
                                   <p className='blog-sec1221'>Qindows Finally Expands FAT32 Formatting...</p>
                                   <p className='blog-sec1222'>Lorem ipsum dolor sit amet,
                                     consectetur adipiscing elit. Etiam interdum ultrices
                                      velit, in facilisis nisl luctus a. Donec felis ipsum, 
                                      eleifend lacinia fringilla sit amet, dictum eu...</p>
                                </div>
                            </div>
                            <div className='blog-sec13'>
                                <button className='buttons' onClick={handleReadMoreClick}>
                                    <p>Read More</p>
                                </button>
                            </div>
                        </div>
                    </Col>
                    <Col md={4}>
                        <div className='blog-sec1'>
                            <div className='blog-sec11'>

                            </div>
                            <div className='blog-sec12'>
                                <div className='blog-sec121'>
                                    <span>08 June 2024</span>
                                    <div  className='ellipse'></div>
                                    <span>Rodrigo</span>
                                </div>
                                <div className='blog-sec122'>
                                   <p className='blog-sec1221'>Video game performers announce strike...</p>
                                   <p className='blog-sec1222'>Lorem ipsum dolor sit amet,
                                     consectetur adipiscing elit. Etiam interdum ultrices
                                      velit, in facilisis nisl luctus a. Donec felis ipsum, 
                                      eleifend lacinia fringilla sit amet, dictum eu...</p>
                                </div>
                            </div>
                            <div className='blog-sec13'>
                                <button className='buttons' onClick={handleReadMoreClick}>
                                    <p>Read More</p>
                                </button>
                            </div>
                        </div>
                    </Col>
                </Row>
                <Row className='g-5'>
                    <Col md={4}>
                        <div className='blog-sec1'>
                            <div className='blog-sec11'>

                            </div>
                            <div className='blog-sec12'>
                                <div className='blog-sec121'>
                                    <span>08 June 2024</span>
                                    <div  className='ellipse'></div>
                                    <span>Rodrigo</span>
                                </div>
                                <div className='blog-sec122'>
                                   <p className='blog-sec1221'>TI gets $4.6bn in Chips Act funding</p>
                                   <p className='blog-sec1222'>Lorem ipsum dolor sit amet,
                                     consectetur adipiscing elit. Etiam interdum ultrices
                                      velit, in facilisis nisl luctus a. Donec felis ipsum, 
                                      eleifend lacinia fringilla sit amet, dictum eu...</p>
                                </div>
                            </div>
                            <div className='blog-sec13'>
                                 <p>Read More</p>
                            </div>
                        </div>
                    </Col>
                    <Col md={4}>
                        <div className='blog-sec1'>
                            <div className='blog-sec11'>

                            </div>
                            <div className='blog-sec12'>
                                <div className='blog-sec121'>
                                    <span>08 June 2024</span>
                                    <div  className='ellipse'></div>
                                    <span>Rodrigo</span>
                                </div>
                                <div className='blog-sec122'>
                                   <p className='blog-sec1221'>Qindows Finally Expands FAT32 Formatting...</p>
                                   <p className='blog-sec1222'>Lorem ipsum dolor sit amet,
                                     consectetur adipiscing elit. Etiam interdum ultrices
                                      velit, in facilisis nisl luctus a. Donec felis ipsum, 
                                      eleifend lacinia fringilla sit amet, dictum eu...</p>
                                </div>
                            </div>
                            <div className='blog-sec13'>
                                <p>Read More</p>
                            </div>
                        </div>
                    </Col>
                    <Col md={4}>
                        <div className='blog-sec1'>
                            <div className='blog-sec11'>

                            </div>
                            <div className='blog-sec12'>
                                <div className='blog-sec121'>
                                    <span>08 June 2024</span>
                                    <div  className='ellipse'></div>
                                    <span>Rodrigo</span>
                                </div>
                                <div className='blog-sec122'>
                                   <p className='blog-sec1221'>Video game performers announce strike...</p>
                                   <p className='blog-sec1222'>Lorem ipsum dolor sit amet,
                                     consectetur adipiscing elit. Etiam interdum ultrices
                                      velit, in facilisis nisl luctus a. Donec felis ipsum, 
                                      eleifend lacinia fringilla sit amet, dictum eu...</p>
                                </div>
                            </div>
                            <div className='blog-sec13'>
                                <p>Read More</p>
                            </div>
                        </div>
                    </Col>
                </Row>
                <Row className='g-5'>
                    <Col md={4}>
                        <div className='blog-sec1'>
                            <div className='blog-sec11'>

                            </div>
                            <div className='blog-sec12'>
                                <div className='blog-sec121'>
                                    <span>08 June 2024</span>
                                    <div  className='ellipse'></div>
                                    <span>Rodrigo</span>
                                </div>
                                <div className='blog-sec122'>
                                   <p className='blog-sec1221'>TI gets $4.6bn in Chips Act funding</p>
                                   <p className='blog-sec1222'>Lorem ipsum dolor sit amet,
                                     consectetur adipiscing elit. Etiam interdum ultrices
                                      velit, in facilisis nisl luctus a. Donec felis ipsum, 
                                      eleifend lacinia fringilla sit amet, dictum eu...</p>
                                </div>
                            </div>
                            <div className='blog-sec13'>
                                <p>Read More</p>
                            </div>
                        </div>
                    </Col>
                    <Col md={4}>
                        <div className='blog-sec1'>
                            <div className='blog-sec11'>

                            </div>
                            <div className='blog-sec12'>
                                <div className='blog-sec121'>
                                    <span>08 June 2024</span>
                                    <div  className='ellipse'></div>
                                    <span>Rodrigo</span>
                                </div>
                                <div className='blog-sec122'>
                                   <p className='blog-sec1221'>Qindows Finally Expands FAT32 Formatting...</p>
                                   <p className='blog-sec1222'>Lorem ipsum dolor sit amet,
                                     consectetur adipiscing elit. Etiam interdum ultrices
                                      velit, in facilisis nisl luctus a. Donec felis ipsum, 
                                      eleifend lacinia fringilla sit amet, dictum eu...</p>
                                </div>
                            </div>
                            <div className='blog-sec13'>
                                <p>Read More</p>
                            </div>
                        </div>
                    </Col>
                    <Col md={4}>
                        <div className='blog-sec1'>
                            <div className='blog-sec11'>

                            </div>
                            <div className='blog-sec12'>
                                <div className='blog-sec121'>
                                    <span>08 June 2024</span>
                                    <div  className='ellipse'></div>
                                    <span>Rodrigo</span>
                                </div>
                                <div className='blog-sec122'>
                                   <p className='blog-sec1221'>Video game performers announce strike...</p>
                                   <p className='blog-sec1222'>Lorem ipsum dolor sit amet,
                                     consectetur adipiscing elit. Etiam interdum ultrices
                                      velit, in facilisis nisl luctus a. Donec felis ipsum, 
                                      eleifend lacinia fringilla sit amet, dictum eu...</p>
                                </div>
                            </div>
                            <div className='blog-sec13'>
                                <p>Read More</p>
                            </div>
                        </div>
                    </Col>
                </Row>
                <Row className='g-5'>
                    <Col md={4}>
                        <div className='blog-sec1'>
                            <div className='blog-sec11'>

                            </div>
                            <div className='blog-sec12'>
                                <div className='blog-sec121'>
                                    <span>08 June 2024</span>
                                    <div  className='ellipse'></div>
                                    <span>Rodrigo</span>
                                </div>
                                <div className='blog-sec122'>
                                   <p className='blog-sec1221'>TI gets $4.6bn in Chips Act funding</p>
                                   <p className='blog-sec1222'>Lorem ipsum dolor sit amet,
                                     consectetur adipiscing elit. Etiam interdum ultrices
                                      velit, in facilisis nisl luctus a. Donec felis ipsum, 
                                      eleifend lacinia fringilla sit amet, dictum eu...</p>
                                </div>
                            </div>
                            <div className='blog-sec13'>
                                <p>Read More</p>
                            </div>
                        </div>
                    </Col>
                    <Col md={4}>
                        <div className='blog-sec1'>
                            <div className='blog-sec11'>

                            </div>
                            <div className='blog-sec12'>
                                <div className='blog-sec121'>
                                    <span>08 June 2024</span>
                                    <div  className='ellipse'></div>
                                    <span>Rodrigo</span>
                                </div>
                                <div className='blog-sec122'>
                                   <p className='blog-sec1221'>Qindows Finally Expands FAT32 Formatting...</p>
                                   <p className='blog-sec1222'>Lorem ipsum dolor sit amet,
                                     consectetur adipiscing elit. Etiam interdum ultrices
                                      velit, in facilisis nisl luctus a. Donec felis ipsum, 
                                      eleifend lacinia fringilla sit amet, dictum eu...</p>
                                </div>
                            </div>
                            <div className='blog-sec13'>
                                <p>Read More</p>
                            </div>
                        </div>
                    </Col>
                    <Col md={4}>
                        <div className='blog-sec1'>
                            <div className='blog-sec11'>

                            </div>
                            <div className='blog-sec12'>
                                <div className='blog-sec121'>
                                    <span>08 June 2024</span>
                                    <div  className='ellipse'></div>
                                    <span>Rodrigo</span>
                                </div>
                                <div className='blog-sec122'>
                                   <p className='blog-sec1221'>Video game performers announce strike...</p>
                                   <p className='blog-sec1222'>Lorem ipsum dolor sit amet,
                                     consectetur adipiscing elit. Etiam interdum ultrices
                                      velit, in facilisis nisl luctus a. Donec felis ipsum, 
                                      eleifend lacinia fringilla sit amet, dictum eu...</p>
                                </div>
                            </div>
                            <div className='blog-sec13'>
                                <p>Read More</p>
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

export default Blog