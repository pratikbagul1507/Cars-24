import { useEffect, useState } from 'react'
import './buyusedcar.css'

const Buyusedcar = () => {
const [usedcarsdata1,setusedcarsdata1]=useState([]);
const [usedcarsdata2,setusedcarsdata2]=useState([]);
const [usedcarsdata3,setusedcarsdata3]=useState([]);

    // const object1 = [
    //     { name: "brows by modul" },
    //     { name: "brows by make" },
    //     { name: "brows by piece " },
    //     { name: "brows by body type" },
    //     { name: "brows by fuel type" },
    //     { name: "brows by transmition" },
    //     { name: "brows by city",},


    // ];
    //  const browsmodul = [
    //             { name: "Used Hyudai 10 Cars In New Delhi" },
    //             { name: "Used Maruti R Car In New delhi" },
    //             { name: "Used Maruti beleni 10 Cars In New Delhi" },
    //             { name: "Used Hyudai city 10 Cars In New Delhi" },
    //             { name: "Used Hyudai creta 10 Cars In New Delhi" },
    //         ]

    //   const browsmodul2 = [
    //             { name: "Used Hyudai 10 Cars In New Delhi" },
    //             { name: "Used Maruti R Car In New delhi" },
    //             { name: "Used Maruti beleni 10 Cars In New Delhi" },
    //             { name: "Used Hyudai city 10 Cars In New Delhi" },
    //             { name: "Used Hyudai creta 10 Cars In New Delhi" },
    //         ]
    useEffect(()=>{
        usedcar1()
        usedcar2()
        usedcar3()
    },[])
const usedcar1 = async ()=>{
    const url = "http://localhost:3000/carsdata1"
    let usedcardata = await fetch(url)
    usedcardata = await usedcardata.json()
    console.log(usedcardata)
    setusedcarsdata1(usedcardata)
}

const usedcar2 = async ()=>{
    const url = "http://localhost:3000/carsdata2"
    let usedcardata = await fetch(url)
    usedcardata = await usedcardata.json()
    console.log(usedcardata)
    setusedcarsdata2(usedcardata)
}

const usedcar3 = async ()=>{
    const url = "http://localhost:3000/carsdata3"
    let usedcardata = await fetch(url)
    usedcardata = await usedcardata.json()
    console.log(usedcardata)
    setusedcarsdata3(usedcardata)
}

    return (
        <>

            <div className="sectionusedcar setwidinsmallsize ">
                <div className="buyusedcar ">
                    <div className='changecity obj'><span>Buy used car in <b>New</b> Delhi</span> <span><b style={{ color: "#ff5200 ", textAlign:"right" }}>Change city</b></span></div>
                  <div>
                      {
                        usedcarsdata1.map((item, index) => (
                           <div className='space' key={index}>
                                <p>{item.name }</p>
                                <span className="arrow">&#x2197;</span>                          
                           </div>
                        
                    ))} 
                  </div>

                   <div>
                      {
                        usedcarsdata2.map((item, index) => (
                           <div  className='space' key={index}>
                                <p>{item.name}</p> 
                                <span className="arrow">&#x2197;</span>                         
                           </div>
                        
                    ))} 
                  </div>

                   <div>
                      {
                        usedcarsdata3.map((item, index) => (
                           <div className='space' key={index}>
                                <p>{item.name}</p> 
                                <span className="arrow">&#x2197;</span>                         
                           </div>
                        
                    ))} 
                  </div>

                </div>

                    {/* <div className='space'>
                        <div  className='obj'><b>Brows By Modul</b></div>
                        {browsmodul.map((item,index) => (
                                <p className='obj'  key={index}>{item.name}</p>
                            )) }
                    </div>

                     <div className='space'>

                        {browsmodul2.map((item,index) => (
                                <p className='obj'  key={index}>{item.name}</p>
                            )) }
                    </div> */}
            </div>
        </>
    )
}
export default Buyusedcar