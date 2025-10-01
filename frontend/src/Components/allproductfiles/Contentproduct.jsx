import React, { useState } from "react";
import ReactSlider from "react-slider";
import ReactPaginate from 'react-paginate';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import "../../assets/contentproduct.css";
import star from "../../assets/star.svg"
import heart2 from "../../assets/heart2.svg"

function Contentproduct({ onBuyClick }) {

    const [value, setValue] = useState(50);

    const itemsPerPage = 10; 
    const items = Array.from({ length: 100 }, (_, i) => `Item ${i + 1}`); 
    const [currentItems, setCurrentItems] = useState([]);
    const [pageCount, setPageCount] = useState(0);
    const [itemOffset, setItemOffset] = useState(0);

    
    React.useEffect(() => {
    const endOffset = itemOffset + itemsPerPage;
    setCurrentItems(items.slice(itemOffset, endOffset));
    setPageCount(Math.ceil(items.length / itemsPerPage));
    }, [itemOffset, itemsPerPage]);

    
    const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % items.length;
    setItemOffset(newOffset);
    };

  return (
    <>
    <Container>
        <Row>
            <div className='contentproduct'>
                <Col md={3}>
                <div className='contentproduct-sec1'>
                    <div className='contentproduct-sec11'>
                        <p>Filter Product</p>
                    </div>
                    <div className='contentproduct-sec12'>
                        <div className='sec12-listhead'>
                            <p>Categories</p>
                        </div>
                        <div className='sec12-listline'></div>
                        <ul className='sec12-ul'>
                            <li className='sec12-li'>
                                <p>All Product</p>
                            </li>
                            <li className='sec12-li'>
                                <p>Smartphone</p>
                            </li>
                            <li className='sec12-li'>
                                <p>Digital Camera</p>
                            </li>
                            <li className='sec12-li'>
                                <p>Gaming Accessories</p>
                            </li>
                            <li className='sec12-li'>
                                <p>Laptop & Notebook</p>
                            </li>
                            <li className='sec12-li'>
                                <p>Computer/PC</p>
                            </li>
                            <li className='sec12-li'>
                                <p>Audio & Video</p>
                            </li>
                            <li className='sec12-li'>
                                <p>IOT</p>
                            </li>
                            <li className='sec12-li'>
                                <p>Other</p>
                            </li>
                        </ul>
                    </div>
                    <div className='contentproduct-brand'>
                        <div className='brand-head'>
                            <p>Brand</p>
                        </div>
                        <div className='sec12-listline'></div>
                        <div className='brand-box'>
                            <input type="checkbox" className='green-box' />
                            <p>All Brand</p>
                        </div>
                        <div className='brand-box'>
                            <input type="checkbox" className='green-box' />
                            <p>Mirante</p>
                        </div>
                        <div className='brand-box'>
                            <input type="checkbox" className='green-box' />
                            <p>Axus</p>
                        </div>
                        <div className='brand-box'>
                            <input type="checkbox" className='green-box' />
                            <p>Avalions</p>
                        </div>
                        <div className='brand-box'>
                            <input type="checkbox" className='green-box' />
                            <p>Rober</p>
                        </div>
                        <div className='brand-box'>
                            <input type="checkbox" className='green-box' />
                            <p>Gigna</p>
                        </div>
                    </div>
                    <div className='contentproduct-price'>
                        <div className='price-head'>
                            <p>Price</p>
                        </div>
                        <div className='sec12-listline'></div>
                        <div className='price-sec'>

                        <ReactSlider
                            className="custom-slider"
                            thumbClassName="custom-thumb"
                            min={0}
                            max={500}
                            value={value}
                            onChange={(value) => setValue(value)}
                            renderTrack={(props, state) => {
                            // Check if this is the active track section
                            const isActiveTrack = state.index === 0;

                             // Apply color based on active or inactive track
                            const trackStyles = {
                            backgroundColor: isActiveTrack ? "#EE9322" : "#8E96A4",
                            borderRadius: "2px",
                            height: "100%",
                            };

                            return <div {...props} style={{ ...props.style, ...trackStyles }} />;
                            }}
                        />
                            <div className="static-thumb" />
                            <label htmlFor="customRange">Price : $0 - ${value}</label>
                        </div>
                    </div>
                    <div className="contentproduct-warranty">
                        <div className='warranty-head'>
                            <p>Warranty</p>
                        </div>
                        <div className='sec12-listline'></div>
                        <div className='warranty-box'>
                            <input type="checkbox" className='green-box' />
                            <p>1 Year</p>
                        </div>
                        <div className='warranty-box'>
                            <input type="checkbox" className='green-box' />
                            <p>2 Years + </p>
                        </div>
                        <div className='warranty-box'>
                            <input type="checkbox" className='green-box' />
                            <p>Lifetime</p>
                        </div>
                    </div>
                    <div className="contentproduct-filter">
                        <p>Filter</p>
                    </div>
                    <div className="contentproduct-banner">

                    </div>
                </div>
                </Col>
                <Col md={9}>
                <div className='contentproduct-sec2'>
                    <div className='contentproduct-sec21'>
                        <p>All Product</p>
                    </div>

                    <Row className='contentproduct-sec22 g-3'>
                        
                            <Col md={3}>
                            <div className='contentproduct-card'>
                                <div className='contentproduct-card1'>
                                                <div className='c-top'>
                                    <div className='contentproduct-card11'>
                                        <div className='contentproduct-card111'>
                                            <img src={star} className='star' />
                                        </div>
                                        <div className='contentproduct-card112'>
                                                <p>5.0</p> 
                                        </div>
                                    </div>
                                    <div className='contentproduct-card12'>
                                        <img src={heart2} className='heart2' />
                                    </div>
                                                </div>
                                </div>
                                <div className='contentproduct-card2'>
                                    <div className='contentproduct-card21'>
                                        <p>Headset T50RP MK3N - Black and Red</p>
                                        <span>200 item sold</span>
                                    </div>
                                    <div className='contentproduct-card22'>
                                        <div className='contentproduct-card221'>
                                            <p>$100</p>
                                        </div>
                                        <div className='contentproduct-card222'>
                                            <button className="buttons" onClick={onBuyClick}>
                                                 <p>Buy</p>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </Col>
                            <Col md={3}>
                            <div className='contentproduct-card'>
                                <div className='contentproduct-card1'>
                                               <div className='c-top'>
                                    <div className='contentproduct-card11'>
                                        <div className='contentproduct-card111'>
                                            <img src={star} className='star' />
                                        </div>
                                        <div className='contentproduct-card112'>
                                            <p>5.0</p>
                                        </div>
                                    </div>
                                    <div className='contentproduct-card12'>
                                        <img src={heart2} className='heart2' />
                                    </div>
                                                </div>
                                </div>
                                <div className='contentproduct-card2'>
                                    <div className='contentproduct-card21'>
                                        <p>Headset T50RP MK3N - Black and Red</p>
                                        <span>200 item sold</span>
                                    </div>
                                    <div className='contentproduct-card22'>
                                        <div className='contentproduct-card221'>
                                            <p>$100</p>
                                        </div>
                                        <div className='contentproduct-card222'>
                                            <button className="buttons" onClick={onBuyClick}>
                                                 <p>Buy</p>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </Col>
                            <Col md={3}>
                            <div className='contentproduct-card'>
                                <div className='contentproduct-card1'>
                                <div className='c-top'>
                                    <div className='contentproduct-card11'>
                                        <div className='contentproduct-card111'>
                                            <img src={star} className='star' />
                                        </div>
                                        <div className='contentproduct-card112'>
                                            <p>5.0</p>
                                        </div>
                                    </div>
                                    <div className='contentproduct-card12'>
                                        <img src={heart2} className='heart2' />
                                    </div>
                                                </div>
                                </div>
                                <div className='contentproduct-card2'>
                                    <div className='contentproduct-card21'>
                                        <p>Headset T50RP MK3N - Black and Red</p>
                                        <span>200 item sold</span>
                                    </div>
                                    <div className='contentproduct-card22'>
                                        <div className='contentproduct-card221'>
                                            <p>$100</p>
                                        </div>
                                        <div className='contentproduct-card222'>
                                            <button className="buttons" onClick={onBuyClick}>
                                                 <p>Buy</p>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </Col>
                            <Col md={3}>
                            <div className='contentproduct-card'>
                                <div className='contentproduct-card1'>
                                <div className='c-top'>
                                    <div className='contentproduct-card11'>
                                        <div className='contentproduct-card111'>
                                            <img src={star} className='star' />
                                        </div>
                                        <div className='contentproduct-card112'>
                                            <p>5.0</p>
                                        </div>
                                    </div>
                                    <div className='contentproduct-card12'>
                                        <img src={heart2} className='heart2' />
                                    </div>
                                                </div>
                                </div>
                                <div className='contentproduct-card2'>
                                    <div className='contentproduct-card21'>
                                        <p>Headset T50RP MK3N - Black and Red</p>
                                        <span>200 item sold</span>
                                    </div>
                                    <div className='contentproduct-card22'>
                                        <div className='contentproduct-card221'>
                                            <p>$100</p>
                                        </div>
                                        <div className='contentproduct-card222'>
                                            <button className="buttons" onClick={onBuyClick}>
                                                 <p>Buy</p>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </Col>
                        
                    
                    </Row>
                    <Row className='contentproduct-sec22 g-3'>
                        
                            <Col md={3}>
                            <div className='contentproduct-card'>
                                <div className='contentproduct-card1'>
                                                <div className='c-top'>
                                    <div className='contentproduct-card11'>
                                        <div className='contentproduct-card111'>
                                            <img src={star} className='star' />
                                        </div>
                                        <div className='contentproduct-card112'>
                                            <p>5.0</p>
                                        </div>
                                    </div>
                                    <div className='contentproduct-card12'>
                                        <img src={heart2} className='heart2' />
                                    </div>
                                                </div>
                                </div>
                                <div className='contentproduct-card2'>
                                    <div className='contentproduct-card21'>
                                        <p>Headset T50RP MK3N - Black and Red</p>
                                        <span>200 item sold</span>
                                    </div>
                                    <div className='contentproduct-card22'>
                                        <div className='contentproduct-card221'>
                                            <p>$100</p>
                                        </div>
                                        <div className='contentproduct-card222'>
                                            <p>Buy</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </Col>
                            <Col md={3}>
                            <div className='contentproduct-card'>
                                <div className='contentproduct-card1'>
                                               <div className='c-top'>
                                    <div className='contentproduct-card11'>
                                        <div className='contentproduct-card111'>
                                            <img src={star} className='star' />
                                        </div>
                                        <div className='contentproduct-card112'>
                                            <p>5.0</p>
                                        </div>
                                    </div>
                                    <div className='contentproduct-card12'>
                                        <img src={heart2} className='heart2' />
                                    </div>
                                                </div>
                                </div>
                                <div className='contentproduct-card2'>
                                    <div className='contentproduct-card21'>
                                        <p>Headset T50RP MK3N - Black and Red</p>
                                        <span>200 item sold</span>
                                    </div>
                                    <div className='contentproduct-card22'>
                                        <div className='contentproduct-card221'>
                                            <p>$100</p>
                                        </div>
                                        <div className='contentproduct-card222'>
                                            <p>Buy</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </Col>
                            <Col md={3}>
                            <div className='contentproduct-card'>
                                <div className='contentproduct-card1'>
                                <div className='c-top'>
                                    <div className='contentproduct-card11'>
                                        <div className='contentproduct-card111'>
                                            <img src={star} className='star' />
                                        </div>
                                        <div className='contentproduct-card112'>
                                            <p>5.0</p>
                                        </div>
                                    </div>
                                    <div className='contentproduct-card12'>
                                        <img src={heart2} className='heart2' />
                                    </div>
                                                </div>
                                </div>
                                <div className='contentproduct-card2'>
                                    <div className='contentproduct-card21'>
                                        <p>Headset T50RP MK3N - Black and Red</p>
                                        <span>200 item sold</span>
                                    </div>
                                    <div className='contentproduct-card22'>
                                        <div className='contentproduct-card221'>
                                            <p>$100</p>
                                        </div>
                                        <div className='contentproduct-card222'>
                                            <p>Buy</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </Col>
                            <Col md={3}>
                            <div className='contentproduct-card'>
                                <div className='contentproduct-card1'>
                                <div className='c-top'>
                                    <div className='contentproduct-card11'>
                                        <div className='contentproduct-card111'>
                                            <img src={star} className='star' />
                                        </div>
                                        <div className='contentproduct-card112'>
                                            <p>5.0</p>
                                        </div>
                                    </div>
                                    <div className='contentproduct-card12'>
                                        <img src={heart2} className='heart2' />
                                    </div>
                                                </div>
                                </div>
                                <div className='contentproduct-card2'>
                                    <div className='contentproduct-card21'>
                                        <p>Headset T50RP MK3N - Black and Red</p>
                                        <span>200 item sold</span>
                                    </div>
                                    <div className='contentproduct-card22'>
                                        <div className='contentproduct-card221'>
                                            <p>$100</p>
                                        </div>
                                        <div className='contentproduct-card222'>
                                            <p>Buy</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </Col>
                        
                    
                    </Row>
                    <Row className='contentproduct-sec22 g-3'>
                        
                            <Col md={3}>
                            <div className='contentproduct-card'>
                                <div className='contentproduct-card1'>
                                                <div className='c-top'>
                                    <div className='contentproduct-card11'>
                                        <div className='contentproduct-card111'>
                                            <img src={star} className='star' />
                                        </div>
                                        <div className='contentproduct-card112'>
                                            <p>5.0</p>
                                        </div>
                                    </div>
                                    <div className='contentproduct-card12'>
                                        <img src={heart2} className='heart2' />
                                    </div>
                                                </div>
                                </div>
                                <div className='contentproduct-card2'>
                                    <div className='contentproduct-card21'>
                                        <p>Headset T50RP MK3N - Black and Red</p>
                                        <span>200 item sold</span>
                                    </div>
                                    <div className='contentproduct-card22'>
                                        <div className='contentproduct-card221'>
                                            <p>$100</p>
                                        </div>
                                        <div className='contentproduct-card222'>
                                            <p>Buy</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </Col>
                            <Col md={3}>
                            <div className='contentproduct-card'>
                                <div className='contentproduct-card1'>
                                               <div className='c-top'>
                                    <div className='contentproduct-card11'>
                                        <div className='contentproduct-card111'>
                                            <img src={star} className='star' />
                                        </div>
                                        <div className='contentproduct-card112'>
                                            <p>5.0</p>
                                        </div>
                                    </div>
                                    <div className='contentproduct-card12'>
                                        <img src={heart2} className='heart2' />
                                    </div>
                                                </div>
                                </div>
                                <div className='contentproduct-card2'>
                                    <div className='contentproduct-card21'>
                                        <p>Headset T50RP MK3N - Black and Red</p>
                                        <span>200 item sold</span>
                                    </div>
                                    <div className='contentproduct-card22'>
                                        <div className='contentproduct-card221'>
                                            <p>$100</p>
                                        </div>
                                        <div className='contentproduct-card222'>
                                            <p>Buy</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </Col>
                            <Col md={3}>
                            <div className='contentproduct-card'>
                                <div className='contentproduct-card1'>
                                <div className='c-top'>
                                    <div className='contentproduct-card11'>
                                        <div className='contentproduct-card111'>
                                            <img src={star} className='star' />
                                        </div>
                                        <div className='contentproduct-card112'>
                                            <p>5.0</p>
                                        </div>
                                    </div>
                                    <div className='contentproduct-card12'>
                                        <img src={heart2} className='heart2' />
                                    </div>
                                                </div>
                                </div>
                                <div className='contentproduct-card2'>
                                    <div className='contentproduct-card21'>
                                        <p>Headset T50RP MK3N - Black and Red</p>
                                        <span>200 item sold</span>
                                    </div>
                                    <div className='contentproduct-card22'>
                                        <div className='contentproduct-card221'>
                                            <p>$100</p>
                                        </div>
                                        <div className='contentproduct-card222'>
                                            <p>Buy</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </Col>
                            <Col md={3}>
                            <div className='contentproduct-card'>
                                <div className='contentproduct-card1'>
                                <div className='c-top'>
                                    <div className='contentproduct-card11'>
                                        <div className='contentproduct-card111'>
                                            <img src={star} className='star' />
                                        </div>
                                        <div className='contentproduct-card112'>
                                            <p>5.0</p>
                                        </div>
                                    </div>
                                    <div className='contentproduct-card12'>
                                        <img src={heart2} className='heart2' />
                                    </div>
                                                </div>
                                </div>
                                <div className='contentproduct-card2'>
                                    <div className='contentproduct-card21'>
                                        <p>Headset T50RP MK3N - Black and Red</p>
                                        <span>200 item sold</span>
                                    </div>
                                    <div className='contentproduct-card22'>
                                        <div className='contentproduct-card221'>
                                            <p>$100</p>
                                        </div>
                                        <div className='contentproduct-card222'>
                                            <p>Buy</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </Col>
                        
                    
                    </Row>
                    <Row className='contentproduct-sec22 g-3'>
                        
                            <Col md={3}>
                            <div className='contentproduct-card'>
                                <div className='contentproduct-card1'>
                                                <div className='c-top'>
                                    <div className='contentproduct-card11'>
                                        <div className='contentproduct-card111'>
                                            <img src={star} className='star' />
                                        </div>
                                        <div className='contentproduct-card112'>
                                            <p>5.0</p>
                                        </div>
                                    </div>
                                    <div className='contentproduct-card12'>
                                        <img src={heart2} className='heart2' />
                                    </div>
                                                </div>
                                </div>
                                <div className='contentproduct-card2'>
                                    <div className='contentproduct-card21'>
                                        <p>Headset T50RP MK3N - Black and Red</p>
                                        <span>200 item sold</span>
                                    </div>
                                    <div className='contentproduct-card22'>
                                        <div className='contentproduct-card221'>
                                            <p>$100</p>
                                        </div>
                                        <div className='contentproduct-card222'>
                                            <p>Buy</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </Col>
                            <Col md={3}>
                            <div className='contentproduct-card'>
                                <div className='contentproduct-card1'>
                                               <div className='c-top'>
                                    <div className='contentproduct-card11'>
                                        <div className='contentproduct-card111'>
                                            <img src={star} className='star' />
                                        </div>
                                        <div className='contentproduct-card112'>
                                            <p>5.0</p>
                                        </div>
                                    </div>
                                    <div className='contentproduct-card12'>
                                        <img src={heart2} className='heart2' />
                                    </div>
                                                </div>
                                </div>
                                <div className='contentproduct-card2'>
                                    <div className='contentproduct-card21'>
                                        <p>Headset T50RP MK3N - Black and Red</p>
                                        <span>200 item sold</span>
                                    </div>
                                    <div className='contentproduct-card22'>
                                        <div className='contentproduct-card221'>
                                            <p>$100</p>
                                        </div>
                                        <div className='contentproduct-card222'>
                                            <p>Buy</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </Col>
                            <Col md={3}>
                            <div className='contentproduct-card'>
                                <div className='contentproduct-card1'>
                                <div className='c-top'>
                                    <div className='contentproduct-card11'>
                                        <div className='contentproduct-card111'>
                                            <img src={star} className='star' />
                                        </div>
                                        <div className='contentproduct-card112'>
                                            <p>5.0</p>
                                        </div>
                                    </div>
                                    <div className='contentproduct-card12'>
                                        <img src={heart2} className='heart2' />
                                    </div>
                                                </div>
                                </div>
                                <div className='contentproduct-card2'>
                                    <div className='contentproduct-card21'>
                                        <p>Headset T50RP MK3N - Black and Red</p>
                                        <span>200 item sold</span>
                                    </div>
                                    <div className='contentproduct-card22'>
                                        <div className='contentproduct-card221'>
                                            <p>$100</p>
                                        </div>
                                        <div className='contentproduct-card222'>
                                            <p>Buy</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </Col>
                            <Col md={3}>
                            <div className='contentproduct-card'>
                                <div className='contentproduct-card1'>
                                <div className='c-top'>
                                    <div className='contentproduct-card11'>
                                        <div className='contentproduct-card111'>
                                            <img src={star} className='star' />
                                        </div>
                                        <div className='contentproduct-card112'>
                                            <p>5.0</p>
                                        </div>
                                    </div>
                                    <div className='contentproduct-card12'>
                                        <img src={heart2} className='heart2' />
                                    </div>
                                                </div>
                                </div>
                                <div className='contentproduct-card2'>
                                    <div className='contentproduct-card21'>
                                        <p>Headset T50RP MK3N - Black and Red</p>
                                        <span>200 item sold</span>
                                    </div>
                                    <div className='contentproduct-card22'>
                                        <div className='contentproduct-card221'>
                                            <p>$100</p>
                                        </div>
                                        <div className='contentproduct-card222'>
                                            <p>Buy</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </Col>
                        
                    
                    </Row>
                    <Row className='contentproduct-sec22 g-3'>
                        
                            <Col md={3}>
                            <div className='contentproduct-card'>
                                <div className='contentproduct-card1'>
                                                <div className='c-top'>
                                    <div className='contentproduct-card11'>
                                        <div className='contentproduct-card111'>
                                            <img src={star} className='star' />
                                        </div>
                                        <div className='contentproduct-card112'>
                                            <p>5.0</p>
                                        </div>
                                    </div>
                                    <div className='contentproduct-card12'>
                                        <img src={heart2} className='heart2' />
                                    </div>
                                                </div>
                                </div>
                                <div className='contentproduct-card2'>
                                    <div className='contentproduct-card21'>
                                        <p>Headset T50RP MK3N - Black and Red</p>
                                        <span>200 item sold</span>
                                    </div>
                                    <div className='contentproduct-card22'>
                                        <div className='contentproduct-card221'>
                                            <p>$100</p>
                                        </div>
                                        <div className='contentproduct-card222'>
                                            <p>Buy</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </Col>
                            <Col md={3}>
                            <div className='contentproduct-card'>
                                <div className='contentproduct-card1'>
                                               <div className='c-top'>
                                    <div className='contentproduct-card11'>
                                        <div className='contentproduct-card111'>
                                            <img src={star} className='star' />
                                        </div>
                                        <div className='contentproduct-card112'>
                                            <p>5.0</p>
                                        </div>
                                    </div>
                                    <div className='contentproduct-card12'>
                                        <img src={heart2} className='heart2' />
                                    </div>
                                                </div>
                                </div>
                                <div className='contentproduct-card2'>
                                    <div className='contentproduct-card21'>
                                        <p>Headset T50RP MK3N - Black and Red</p>
                                        <span>200 item sold</span>
                                    </div>
                                    <div className='contentproduct-card22'>
                                        <div className='contentproduct-card221'>
                                            <p>$100</p>
                                        </div>
                                        <div className='contentproduct-card222'>
                                            <p>Buy</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </Col>
                            <Col md={3}>
                            <div className='contentproduct-card'>
                                <div className='contentproduct-card1'>
                                <div className='c-top'>
                                    <div className='contentproduct-card11'>
                                        <div className='contentproduct-card111'>
                                            <img src={star} className='star' />
                                        </div>
                                        <div className='contentproduct-card112'>
                                            <p>5.0</p>
                                        </div>
                                    </div>
                                    <div className='contentproduct-card12'>
                                        <img src={heart2} className='heart2' />
                                    </div>
                                                </div>
                                </div>
                                <div className='contentproduct-card2'>
                                    <div className='contentproduct-card21'>
                                        <p>Headset T50RP MK3N - Black and Red</p>
                                        <span>200 item sold</span>
                                    </div>
                                    <div className='contentproduct-card22'>
                                        <div className='contentproduct-card221'>
                                            <p>$100</p>
                                        </div>
                                        <div className='contentproduct-card222'>
                                            <p>Buy</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </Col>
                            <Col md={3}>
                            <div className='contentproduct-card'>
                                <div className='contentproduct-card1'>
                                <div className='c-top'>
                                    <div className='contentproduct-card11'>
                                        <div className='contentproduct-card111'>
                                            <img src={star} className='star' />
                                        </div>
                                        <div className='contentproduct-card112'>
                                            <p>5.0</p>
                                        </div>
                                    </div>
                                    <div className='contentproduct-card12'>
                                        <img src={heart2} className='heart2' />
                                    </div>
                                                </div>
                                </div>
                                <div className='contentproduct-card2'>
                                    <div className='contentproduct-card21'>
                                        <p>Headset T50RP MK3N - Black and Red</p>
                                        <span>200 item sold</span>
                                    </div>
                                    <div className='contentproduct-card22'>
                                        <div className='contentproduct-card221'>
                                            <p>$100</p>
                                        </div>
                                        <div className='contentproduct-card222'>
                                            <p>Buy</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            </Col>
                            <div className="contentproduct-pagination">
                            <ReactPaginate
                                breakLabel=".........."
                                nextLabel="&#62;"
                                onPageChange={handlePageClick}
                                pageRangeDisplayed={4}
                                marginPagesDisplayed={1}
                                pageCount={pageCount}
                                previousLabel="&#60;"
                                containerClassName="pagination"
                                activeClassName="active"
                            />
                            </div>
                    
                    </Row>

                </div>
                
                </Col>
            </div>
        </Row>
    </Container>
    </>
  )
}

export default Contentproduct