import React from "react";
import { facility_appointments } from "../facility/questions";
import { practicioner_appointments } from "../doctor/questions";
import { client_appointments } from "../client/questions";
import Appoint from "./appoint";

export default function MyAppointments(props){
    //console.log(props.props);
    const identification = {facility : facility_appointments,
    doctor : practicioner_appointments, client : client_appointments}
    return(
            <div className="indiv"> 
            <div className="sectionBody">
                <Appoint props={identification[props.props]}/>
               
            </div>
           
        </div>

    )
}