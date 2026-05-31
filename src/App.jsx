import Navigation from './navigationbar/Navigation'
import Mainimage from './main-image/Mainimage'
import Otherhomepage from './anotherhomepage/Otherhomepage'
import Locationbar from './locationbox/Locationbar'
import Imagecomponent from './image-component/Imagecomponent'
import React, { useState } from 'react';
import Signin from './sign-in/Signin'
import Sellcar from './sellcar/Sellcar'
import Nextbigpage from './nextpage/Nextbigpage'
// import Buyusedcar from './buyusedcar/Buyusedcar'


function App() {
 const [locationtrue,setLocationtrue]=useState(false);
 const [selectcity,setSelectcity]=useState("Select location");

  return (
    <>
  
  <Navigation locationtrue={()=>setLocationtrue(true)} city={selectcity} istrue={locationtrue}></Navigation>
   
  {locationtrue && <Locationbar locationtrue={()=>setLocationtrue(false)} city={setSelectcity} />}

 <Mainimage istrue = {locationtrue}  />  
 <Imagecomponent  istrue = {locationtrue} />
    {/* <Otherhomepage/>
    <Signin />  */}
     
    <Nextbigpage />
    {/* <Buyusedcar /> */}
  
     
    
    </>
  )
}

export default App
