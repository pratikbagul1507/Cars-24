import './carservices.css'
const Carservices = ()=>{

    
    const object1 = [
        { name: "View And Pay Chaalan" },
        { name: "Vehical History report" },
        { name: "Car scrap" },
        { name: "Check Vehical Details" },
        { name: "Predelever Inspection " },
    ];

   
    return(
        <>
       <div className="sectioncarservices setwidinsmallsize">
         <div className='sectioncarservices-box'>
            <div className='bold'><b>Car Services</b></div>
            {object1.map((item,index)=>(
                <p className='obj' key={index}>{item.name}</p>
            ))}
        </div>
        
       </div>
        </>
    )
}
 
export default Carservices