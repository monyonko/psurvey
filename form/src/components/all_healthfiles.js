import React from "react";
import { facility_health_files } from "../facility/questions";
import { practitioner_health_files } from "../doctor/questions";
import { client_health_files } from "../client/questions";
import Appoint from "./appoint";

export default function IHealth(props){
    //console.log(props.props);
    const identification = {facility : facility_health_files,
    doctor : practitioner_health_files, client : client_health_files}
    return(
        <div className="indiv">
            <div className="sectionBody">
                <Appoint props={identification[props.props]}/>
               
            </div>
            
                    
        </div>
            
    )
}
