import './sellcar.css'

const Sellcar = ()=>{

    
    const object1 = [
        { name: "used cell car" },
        { name: "Sell car in delhi" },
        { name: "Sell car in mumbai" },
        { name: "Sell car in hydrabad" },
        { name: "Sell car in pune" },
        { name: "Sell car in chennai" },
    ];

    const object2 = [
        { name: "Sell car in mumbai" },
        { name: "Sell car in banglor" },
        { name: "Sell car in thane" },
        { name: "Sell car in chennai" },
        { name: "Sell car in lakhnau",},
        {name: "Sell car in surat",},


    ];

    const object3 = [
        { name: "Sell car in banglor " },
        { name: "Sell car in gajiyabad" },
        { name: "Sell car in panvel" },
        { name: "Sell car in vadodra" },
    ];
   
    return(
        <>
       <div className="sectioncellcar setwidinsmallsize">
         <div className='sectioncellcar-box'>
            <div className='boldtext'><b>Cell car</b></div>
            {object1.map((item,index)=>(
                <p className='obj' key={index}>{item.name}</p>
            ))}
        </div>

         <div className='sectioncellcar-box'>
            
            {object2.map((item,index)=>(
                <p className='obj' key={index}>{item.name}</p>
            ))}
        </div>

        <div className='sectioncellcar-box'>
            
            {object3.map((item,index)=>(
                <p className='obj' key={index}>{item.name}</p>
            ))}
        </div>
       </div>
        </>
    )
}
 
export default Sellcar