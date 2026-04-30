import './App.css';


import Section from './components/itemContainer';
import Category from './components/optional';
import Verification from './components/verification';
import FacilityDetails from './components/facilitydetails';
import MyComponent from './components/medicineSectors';
import {Route, Routes} from "react-router-dom";

import MyAppointments from './components/all_appointments';
import { GlobalContextState } from './components/context';
import Recaptcha from './components/recaptcha';
import Introduction from './components/intro';
import FinalRemarks from './components/final_remarks';
import Premature from './components/premature';
import Client from './components/client';
import ClientIntroduction from './components/clientIntro';
import Summation from './components/summation';




function App() {
  const {
    clientState: clientType,

  } = GlobalContextState();
  
  // useEffect(()=>{
  //    const changeType = () =>{
  //     recipient = clientType;
  //   }
    
  //   changeType()
  // }, [ clientType]);
 

  //console.log(clientType);
  //console.log(typeof(clientType));

  return (
    
      <Routes className="appContainer"> 
        <Route path='/' element={<ClientIntroduction/>}/>
        <Route path='identity' element={<Verification/>}/>
        <Route path='mIdentity' element={<MyComponent/>}/>
        <Route path="fIdentity" element={<FacilityDetails/>}/>
        <Route path="client" element={<Client/>}/>
        <Route path="classification"  element={<Category/>}/>
        <Route path='botstatus' element={<Recaptcha/>}/>
        <Route path='kwaheri' element={<FinalRemarks/>}/>
        <Route path="section" element={<Section props={clientType}/>}/> 
        <Route path='premature' element={<Premature/>}/>
        <Route path="sudu" element={<Summation/>}/>
        <Route path="*" element={<Introduction/>}/>
        <Route path ="/appointments" element={<MyAppointments/>}/>
        <Route path="sudu" element={<Summation/>}/>
        
        
      </Routes>

    
    )
  }
export default App;