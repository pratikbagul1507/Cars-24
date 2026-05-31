import './carfinace.css'
const Carfinance = ()=>{
     
    const object1 = [
        { name: "used car loan" },
        { name: "Loan against car" },
        { name: "Personal loan" },
        { name: "Credit card" },
    ];

    const object2 = [
        { name: "Overview" },
        { name: "Feature & benifits" },
        { name: "Application Process" },
        { name: "EMI Calculator" },
        { name: "Document & Eligibility",},
    ];

    const object3 = [
        { name: "Interest Rate ANd Charges"},
        { name: "WhyLOAN24?" },
    ];
    return(
        <>
        <div className='carfinancesection setwidinsmallsize'>
         <div className='sectionfinance-box seprate'>
            {object1.map((item,index)=>(
                <p className='obj' key={index}>{item.name}</p>
            ))}
        </div>

         <div className='sectionfinance-box'>
            <div className='carloan'><b>Used Car Loan</b></div>
            {object2.map((item,index)=>(
                <p className='obj' key={index}>{item.name}</p>
            ))}
        </div>

        <div className='sectionfinance-box'>
            
            {object3.map((item,index)=>(
                <p className='obj' key={index}>{item.name}</p>
            ))}
        </div>

        </div>
        </>
    )
}
export default Carfinance