import './Navigation.css';
import profile from './profile-icon.png';
import cars24 from './cars24-logo.jpg'
import mappin from './map-pin.png'
import Buyusedcar from '../buyusedcar/Buyusedcar';
import { useEffect, useState } from 'react';
import Sellcar from '../sellcar/Sellcar';
import Carfinance from '../carfinance/Carfinance';
import Newcar from '../newcar/Newcar';
import Carservices from '../carservices/Carsevices';
import { Link } from 'react-router-dom';


function Navigation({locationtrue,city,istrue,}){
 const [usedcar,setUsedcar]=useState(false);
// const [sellcar,setSellcar]=useState(false)
// const [carfinance,setCarfinance]=useState(false)
// const [newcar,setNewcar]=useState(false)
// const [carservice,setCarservice]=useState(false)

return(
    <>
   

     <div className="container">
            <div className="section1"   style={{ filter: istrue ? "blur(10px)":""}}>

                <div className="section1-navigation">
                    <img className="cars24-logo" src={cars24} alt="cars24"/>

                    <div className="locationbox"onClick={locationtrue}>
                        <a href="#"><img src={mappin}/><b> {city ? city:""} </b></a>
                    </div>

                    <div className="section1-navigation-box">
                    <ul className="section1-ul">
                        <li onMouseMove={()=> setUsedcar(true)}onMouseLeave={()=>setUsedcar(false)}><a href="Buy used car">Buy used car</a></li>
                        {/* <li onMouseMove={()=> !istrue && setSellcar(true)}onMouseLeave={()=>setSellcar(false)} ><a className='sellcar' href="Sell car"><b>Sell car</b></a></li>
                        <li onMouseMove={()=> !istrue && setCarfinance(true)}onMouseLeave={()=>setCarfinance(false)} ><a href="Car finance">Car finance</a></li>
                        <li onMouseMove={()=> !istrue && setNewcar(true)}onMouseLeave={()=>setNewcar(false)}><a href="New car">New car</a></li>
                        <li onMouseMove={()=> !istrue && setCarservice(true)}onMouseLeave={()=>setCarservice(false)}><a href="Car services">Car services</a></li> */}
                    </ul>
                    </div>
                </div>

                
                   
                    <div className="section-profile">
                     <img className="profile-icon" src={profile} />
                    <div>
                        <p className="Sign-in">Hello, Sign in</p>
                        <h3 className="Account">Account</h3>
                    </div>
                     </div>
                   
           
       
            </div>
        
               
            
        </div>
         {usedcar && <Buyusedcar />}
        {/* {sellcar && <Sellcar />}
        {carfinance && <Carfinance />}
        {newcar && <Newcar />}
        { carservice && <Carservices />} */}


            


    </>
)
}
export default Navigation