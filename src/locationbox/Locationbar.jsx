import './Locationbar.css'
import mappin from './map-pin.png'
import cross from './cros-mark.jpg'
import search from './search-icon.png'
import dehli from './new-delhi.png'
import Bangalore from './bangalore.png'
import Mumbai from './mumbai.png'
import hyderbad from './hyderabad.png'
import ahemdabd from './ahmedabad.png'
import pune from './pune.png'
import indor from './Indore.png'
import japur from './jaipur.png'
import lukhnau from './lucknow.png'
import chennai from './chennai.png'
import agra from './agra.png'
import vadodara from './vadodara.jpeg'
import kolkata from './kolkata.png'
import { useState } from 'react'


export default function Locationbar({ locationtrue, city }) {


    return (
        <>

           
                <div className='main'>
                    <div className="section3">
                        <div className="section3-title">
                            <h4 class="section3-select-city"  >Select your city</h4>
                            <a href="#"><img src={cross} onClick={locationtrue} /></a>
                        </div>


                        <div className="section3-a-box">

                            <div className="secction3-searchbox">
                                <img className="secction3-search-icon" src={search} />
                                <input type="text" name="" value="" placeholder="Search for your city" className="section3-imputbox" />
                            </div>



                            <div>
                                <div className="section3-nextinputbox">
                                    <img src={mappin} alt="mappin" className="secction3-map-pin" />
                                    <h3 className="section3-h3">Unable to access location</h3>
                                </div>
                                <p className="section3-p">You have previusly denide acces</p>
                            </div>
                        </div>

                        <h3 >Popular cities</h3>


                        <div class="section3-images">
                            <ul>
                                <li onClick={() => city("New Delhi")}><div><img src={dehli} onClick={locationtrue} /></div><b>New Delhi</b></li>
                                <li onClick={() => city("Bangalore")}><div><img src={Bangalore} onClick={locationtrue} /></div><b>Bangalore</b></li>
                                <li onClick={() => city("Mumbai")}><div><img src={Mumbai} onClick={locationtrue} /></div><b>Mumbai</b></li>
                                <li onClick={() => city("Hyderabad")}><div><img src={hyderbad} onClick={locationtrue} /></div><b>Hyderabad</b></li>
                                <li onClick={() => city("Ahemedab")}><div><img src={ahemdabd} onClick={locationtrue} /></div><b>Ahemedab</b></li>
                                <li onClick={() => city("Pune")}><div><img src={pune} onClick={locationtrue} /></div><b>Pune</b></li>
                                <li onClick={() => city("Indore")}><div><img src={indor} onClick={locationtrue} /></div><b>Indore</b></li>
                                <li onClick={() => city("Jaipur")}><div><img src={japur} onClick={locationtrue} /></div><b>Jaipur</b></li>
                                <li onClick={() => city("Lucknow")}><div><img src={lukhnau} onClick={locationtrue} /></div><b>Lucknow</b></li>
                                <li onClick={() => city("Chennai")}><div><img src={chennai} onClick={locationtrue} /></div><b>Chennai</b></li>
                                <li onClick={() => city("Agra")}><div><img src={agra} onClick={locationtrue} /></div><b>Agra</b></li>
                                <li onClick={() => city("Vadodara")}><div><img src={vadodara} onClick={locationtrue} /></div><b>Vadodara</b></li>
                                <li onClick={() => city("Kolkata")}><div><img src={kolkata} onClick={locationtrue} /></div><b>Kolkata</b></li>
                            </ul>
                        </div>

                    </div>
                </div>
            

        </>
    )
}