import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import "../../assets/blogbtm.css";

function Blogdetailbtm() {
  return (
    <>
    <Container>
        <div className='blogdetailbtm'>
            <Row>
                <Col md={8}>
                <div className='blogdetailsec3'>
                    <div className='blogdetailsec31'>
                        <p>Are Mainframes an Indicator of Banking Reliability?</p>
                        <div className='blogdetailsec311'>
                            <span>08 June 2024</span>
                            <div className='ellipse'></div>
                            <span>By Rob Enderle</span>
                        </div>
                    </div>

                    <p className='blogdetailsec32'>
                    I was on a call with Broadcom last week. A representative from a bank was
                    also on the call and talked about how their use of a mainframe computer
                    was connected to their commitment to security, reliability, and availability
                    for their customers. In an earlier IBM call with some banks, they all indicated
                    that their use of the mainframe helped them make better decisions, as well.
                    </p>

                    <p className='blogdetailsec32'>
                    These conversations got me wondering if the recent failures of Silicon Valley
                    Bank and First Republic Bank had something to do with whether they used mainframes.
                    While this is a small sample, neither of the failed banks (according to this report) 
                    used mainframes, while JPMorgan Chase & Co., the bank that bought First Republic, does.<br/>
                    There is a decent chance that banks using mainframes prioritize low risk, while banks that
                    do not may be more willing to take unreasonable risks. With people currently concerned about
                    where to put their money safely, one of the questions you should ask is, “Do you use a
                    mainframe for your mission-critical applications?”
                    </p>

                    <p className='blogdetailsec32'>
                    Let’s explore the relationship between mainframes and banking risks. Then we’ll close
                    with my Product of the Week, a little device that could allow your smartphone battery
                    to last indefinitely. I had doubts, given how the device looked, but it does perform
                    as advertised.
                    </p>

                    <p className='blogdetailsec33'>
                        Mainframe Administration Challenges
                    </p>

                    <p className='blogdetailsec32'>
                        The first really big company I worked for was IBM. That was right
                        at the birth of the PC, and, back then, compared to PCs, mainframes
                        sucked. Don’t get me wrong. Mainframes were far more reliable and
                        secure, but you needed MIS (now called IT) to do everything for you.
                        That organization seemed to enjoy getting every request wrong and 
                        using an execution schedule measured in years.
                    </p>

                    <p className='blogdetailsec32'>
                        We used to joke that getting anything out of MIS required
                        sacrificing a chicken and dancing naked around a fire, 
                        though HR frowned on doing that, so we never validated 
                        the theory. With a PC and, later, a server, you could get 
                        things done much more quickly and meet your deadlines.
                    </p>    

                    <p className='blogdetailsec32'>
                        But along with that improvement in flexibility, we went from
                        uptime measured in years to uptime measured in hours. Both
                        platforms changed over time: mainframes evolved to be more 
                        flexible without giving up security, reliability, and availability,
                        and PCs remained easier to use but made considerable improvements
                        in security, reliability, and availability, though they still 
                        lag the mainframe significantly.
                    </p>

                    <p className='blogdetailsec32'>
                        Mainframes tend to be more expensive and difficult to administer
                        due to a talent shortage, but IBM, Broadcom, BMC, and others have
                        aggressively moved to increase training. While the lack of trained
                        people has somewhat relaxed, it is generally still harder to find
                        a good mainframe staff than it is to find a good x86 server staff.
                    </p>

                    <p className='blogdetailsec33'>
                    Mainframes and Banks
                    </p>

                    <p className='blogdetailsec32'>
                    Mainframes exist in critical mass in three verticals: banking,
                    health care, and government. But banking has been the most 
                    aggressive at preserving this technology overall. Why? Because 
                    typically, banks need to maintain a solid reputation and meet 
                    heavy regulatory requirements, and find mainframes are better at
                    balancing cost and risk than most other segments.
                    </p>

                    <p className='blogdetailsec32'>
                    Therefore, the selection and sustained use of a mainframe
                    by a bank may be a direct indicator of how well the bank
                    internally manages risk. In other words, banks that have
                    mainframes place risk mitigation in front of cost, while
                    banks that do not may place cost over risk mitigation.
                    </p>

                    <p className='blogdetailsec32'>
                    Not properly managing risk has been connected to both the
                    recent Silicon Valley Bank and First Republic Bank failures, 
                    suggesting the connection between risk mitigation and the selection
                    of technology to be at least anecdotally connected. While it is
                    clearly neither the only nor the absolute indicator of sound
                    risk management, mainframe use may be one of the most easily
                    acquired indicators of a bank’s risk vs. profit priorities.
                    </p>
                </div>
                </Col>
                <Col md={4}>
                <div className='blogdetailsec4'>
                    
                </div>
                </Col>
            </Row>
        </div>
    </Container>
    </>
  )
}

export default Blogdetailbtm