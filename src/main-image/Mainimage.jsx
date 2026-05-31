import './Mainimage.css'
import image from './bagckround-image.jpg'

function Mainimage({istrue}){
  
    return(
        <>
        <div className='container'>
            <div className='section2'>
                <img className='section2-bagckround-image' src={image} style={{ filter: istrue ? "blur(10px)":""}} />
               
                
            </div>
           
            </div>
        </>
    ) 
}
export default Mainimage