import React from "react";
import { facility_services as facility_monitoring}  from "../facility/questions";
import { client_monitoring } from "../client/questions";
import { practitioner_monitoring } from "../doctor/questions";
import Appoint from "./appoint";


export default function IMonitoring(props){

    const identification = {facility : facility_monitoring,
    doctor : practitioner_monitoring, client : client_monitoring}
    return(
        <div className="indiv">
        <div className="sectionBody">
            <Appoint props={identification[props.props]}/>
           
        </div>
        
                
    </div>
    )
}