import honda from './honda-logo.webp'
import mahindra from './mahindra-logo.webp'
import maruti from './maruti-suzuki-logo.png'
import ford from './ford-logo.webp'
import hyundai from './hyundai.webp'
import tata from './tata.png'
import toyota from './toyota.png'
import renault from './renault.png'
import './Imagecomponent.css'
function Imagecomponent({istrue}){
    return(
        <>
            <div className="container" style={{ filter: istrue ? "blur(10px)":""}}>
                <div className="imagecomponent">

                    <div className="section2-bagckround-image-box1">
                    <b className="section2-sell-car">Sell your car in minutes</b>
                    <p className="section2-get-payment"><b>Get doorstep pick up <br /> and instant payment</b></p>
                </div>


                    <div className="sign-box">
                        <p className="sign-box-car-number"><b>Enter your car number</b></p>
<div>
    
                        <div className="sign-box-inputbox">
                            <input type="text" name="" defaultValue="" className="inputbox" />                               
                        </div>

                        <b className="get-car-price">Get car price</b>
</div>
                       <div className='imagecomponent-flexbox'>
                         
                        <p className="car-brand">Start with your car brand</p>

                        <div className="cars-logos">

                            <ul>
                                <li><div><img src={honda} /></div></li>
                                <li><div><img src={mahindra} /></div></li>
                                <li><div><img src={maruti} /></div></li>
                                <li><div><img src={ford} /></div></li>
                           
                                <li><div><img src={hyundai} /></div></li>
                                <li><div><img src={tata} /></div></li>
                                <li><div><img src={toyota} /></div></li>
                                <li><div><img src={renault} /></div></li>
                            </ul>               
                        </div>
                       </div>
                                
                            <b className="sign-box-view">View All</b>
                            

                    </div>

                    
                </div>
            </div>
        </>
    )
}

export default Imagecomponent;