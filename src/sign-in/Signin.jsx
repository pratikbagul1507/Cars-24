import './Signin.css'
import cars from './GBN_CARS24.jpg'
import cars24 from './cars24.svg'
import whatsapp from './whatsapp.svg'
import crossmark from './cros-mark.png'
const  Signin =() =>{
    return(
        <>
        

           <div className="sectionsignin">
                <div className='section4-img-box'> 
                    <img src={cars} className='section4-carsimage' />
                    <img className='cars24logo' src={cars24} />
                    <p><b>A whole new world of Cars</b></p>
                </div>
           
                <div className="section4-login">
                    <div className='section4-crossimages'> 
                        <img src={crossmark} />
                    </div>
                   
                    <b className='logoin'>Log in</b>
                    <p className='to-continue'>to continue</p> 
                    <p className='section4-mobilenumber'><b>Mobil Number</b></p> 

                    <div  className="secction4-searchbox">
                        <p><b>+99-</b></p>
                        <input type="text" name="" defaultValue="" placeholder="999 999 9999" className="section4-imputbox" />
                    </div> 

                    <div className='section4-whatsapp'>
                        <img src={whatsapp} />
                        <div>
                            <b>Get instant updates</b>
                            <p>from CAARS@$ on your <b>WhatsApp</b></p>
                        </div>
                        <input type="checkbox" className='section4-checbox' name="" defaultValue="" checked />
                    </div>

                    <input type="text" className='section4-otpbox' name="" defaultValue="" placeholder='GET OTP' disabled />

                    <div className='section4-unorder'>
                        <p>By logging in, you agree to CARS24's</p>
                        <ul>
                            <li>CARS@$'s Privacy <a href="#">Privacy Polic </a> and <a href="#"> Terms & Conditions</a></li>
                            <li>CARS24 NBFC’s <a href="#">Terms & Conditions</a> and <a href="#">TU CIBIL Terms of Use</a> </li>
                        </ul>
                    </div>
                </div>

                

            </div> 

        
        </>
    )
}

export default Signin