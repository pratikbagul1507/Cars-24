import Navigation from "../navigationbar/Navigation";
import image from './images/hero-image.webp'
import cars24logo from "./images/cars24-logo.jpg"
import usecar from "./images/buy-use-car.png"
import sels from "./images/sellc-car.png"
import valution from "./images/car-valuation.png"
import newcar from "./images/new-car.png"
import loan from "./images/car-loan.png"
import personalloan from "./images/personal loan.png"
import insurence from "./images/insurence.png"
import more from "./images/more.svg"
import search from './images/search-icon.png'

import ford from './images/ford.png'
import honda from './images/honda.png'
import hyundia from './images/hyundia.png'
import kia from './images/kia.png'
import mahindra from './images/mahindra.png'
import maruti from './images/maruti.png'
import tata from './images/tata.png'
import toyota from './images/toyota.png'




const alternate = 'this image is cars24'
import "./Otherhomepage.css"
export default function Otherhomepage() {
    return (
        <>
            <Navigation />
            
                <div className="otherimagesection1">
                    <img src={image} alt={alternate} className="section1-image" />
                    <div className="section1-content">
                        <div className="section1-welcom">
                            <b>Welcome to</b>
                            <img src={cars24logo} />
                        </div>
                        <h2 className="betterdrives">better derives, better lives</h2>
                    </div>
                </div>


                <div className="other-home-page-section2">
                    <div className="otherimagesection2">
                        <div className="section2-div">
                            <a href="#"><img src={usecar} /></a>
                            <p>Buy used car</p>
                        </div>

                        <div className="section2-div">
                            <a href="#"><img src={sels} /></a>
                            <p>Sell car</p>
                        </div>

                        <div className="section2-div">
                            <a href="#"><img src={valution} /></a>
                            <p>Used Car Valuation</p>
                        </div>

                        <div className="section2-div">
                            <a href="#"><img src={newcar} /></a>
                            <p>New cars</p>
                        </div>

                        <div className="section2-div">
                            <a href="#"><img src={loan} /></a>
                            <p>Cars loan</p>
                        </div>

                        <div className="section2-div">
                            <a href="#"><img src={personalloan} /></a>
                            <p>Personal loan</p>
                        </div>

                        <div className="section2-div">
                            <a href="#"><img src={insurence} /></a>
                            <p>Insurence</p>
                        </div>

                        <div className="section2-div">
                            <a href="#"><img src={more} /></a>
                            <p>More</p>
                        </div>

                    </div>

                    <div className="other-home-page-section2-box">
                        <img src={search} alt="icon" className="other-home-page-section2-box-image" />
                        <input type="text" value="" name="" className="other-home-page-section2-box-inputbox" />
                    </div>



                    <div className="section-Otherhomepage">

                        <div className="section2-otherhomepage-cars">
                            <a href="#"><img src={ford} alt="" /></a>

                        </div>

                        <div className="section2-otherhomepage-cars">
                            <a href="#"><img src={honda} alt="" /></a>

                        </div>

                        <div className="section2-otherhomepage-cars">
                            <a href="#"><img src={hyundia} alt="" /></a>

                        </div>

                        <div className="section2-otherhomepage-cars">
                            <a href="#"><img src={kia} alt="" /></a>

                        </div>

                        <div className="section2-otherhomepage-cars">
                            <a href="#"><img src={mahindra} alt="" /></a>

                        </div>

                        <div className="section2-otherhomepage-cars">
                            <a href="#"><img src={tata} alt="" /></a>

                        </div>

                        <div className="section2-otherhomepage-cars">
                            <a href="#"><img src={toyota} alt="" /></a>

                        </div>

                        <div className="section2-otherhomepage-cars">
                            <a href="#"><img src={maruti} alt="" /></a>

                        </div>

                        <p className="view-all-cars"><b>View all cars</b></p>

                    </div>


                </div>

        </>
    )
}