import './newcar.css'
import honda from './images/mahindra-logo.webp'
import maruti from './images/maruti-suzuki-logo.png'
import renault from './images/renault.png'
import toyota from './images/toyota.png'
const  Newcar = ()=>{

    
    const object1 = [
        { name: "Popular Brand" },
        { name: "Popular Cars" },
        { name: "Popular by Body type" },
        { name: "Car By Price Rnge" },
        { name: "Explore New Car " },
        { name: "Compaire" },
    ];

    const images =[
        {image:honda},
        {image:maruti},
        {image:renault},
        {image:toyota},
    ]
   
    return(
        <>
       <div className="sectionnewcar setwidinsmallsize">
         <div className='sectionnewcar-box'>
            {object1.map((item,index)=>(
                <p className='obj' key={index}>{item.name}</p>
            ))}
        </div>
         <div>
            <div className='popular'><b>Popular Brands</b></div>
        <div className='flex'>
                

             {
                images.map((image,index)=>(
                   <ul className='newcarlogos' key={index}>
                   
                    <li>
                        <div>
                            <img src={image.image} alt="" />
                        </div>
                    </li>
                   </ul>
                ))
            } 
        </div>
         </div>
       </div>
        </>
    )
}
 
export default Newcar