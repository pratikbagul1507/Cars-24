
import calender from './images/calender.png'
import stering from './images/stering.png'
import massage from './images/massege.png'
import arro from './images/arrow.png'
import file from './images/file.png'
import shake from './images/hand.png'
import coin from './images/handcoin.png'
import circle from './images/faq.png'
import './style.css'
const Account =({accounttrue,accountfalse})=>{

    return(
        <>
        <div className='sectionaccount'onMouseMove={accounttrue}onMouseLeave={accountfalse}>
        <b className="log-in">LOG IN/SIGN UP</b>
       <div className='colordiv'>
         <div className='login-ponts'>
          <div className='flexdiv'>
             <ul><li><div> <img src={calender} alt="" /></div></li></ul>
            <b>My Appointment</b>
          </div>
            <p>SELL</p>
        </div>
        <hr />
        <div className='login-ponts'>
           <div className='flexdiv'>
            <ul><li><div> <img src={stering} alt="" /></div></li></ul>
            <b>My Booking</b>
           </div>
            <p>BUY</p>
        </div>
        <hr />
        <div className='withtwocontent flexdiv'>
            <ul><li><div><img src={massage} alt="" /></div></li></ul>
            <b>My Orders</b>
        </div>
        <hr />
       </div>
        <div className='withtwocontent flexdiv'>
            <ul><li><div><img src={arro} alt="" /></div></li></ul>
            <b>Resource</b>
        </div>
        <div className='withtwocontent flexdiv'>
            <ul><li><div><img src={file} alt="" /></div></li></ul>
            <b>RC Transfer Status</b>
        </div>
        <div className='withtwocontent flexdiv'>
            <ul><li><div><img src={shake} alt="" /></div></li></ul>
            <b>Becom Our Parrent</b>
        </div>
         <div className='withtwocontent flexdiv'>
            <ul><li><div><img src={coin} alt="" /></div></li></ul>
            <b>Becom Carc24 Parrent</b>
        </div>
         <div className='withtwocontent flexdiv'>
            <ul><li><div><img src={circle} alt="" /></div></li></ul>
            <b>FAQ</b>
        </div>

        </div>
        </>
    )
}
export default Account