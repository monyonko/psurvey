import React, {useEffect} from "react";


import { facility_appointments } from "../facility/questions";
import { facility_health_files } from "../facility/questions";
import { facility_questions } from "../facility/questions";
import { facility_services } from "../facility/questions";

import { client_appointments } from "../client/questions";
import { client_health_files } from "../client/questions";
import { client_monitoring } from "../client/questions";
import { client_questions } from "../client/questions";
import { pet_health } from "../client/questions";

import { practicioner_appointments } from "../doctor/questions";
import { practicioner_questions } from "../doctor/questions";
import { practitioner_health_files } from "../doctor/questions";
import { practitioner_monitoring } from "../doctor/questions";
import { GlobalContextState } from "./context";

export default function Summation(){
    const {
        setFQst,
        setCQst,
        setPQst

    } = GlobalContextState;


    const clity = Object.keys(client_appointments).length + Object.keys(client_health_files).length +
    Object.keys(client_monitoring).length + Object.keys(client_questions).length + Object.keys(pet_health).length

    const plity = Object.keys(practicioner_appointments).length + Object.keys(practicioner_questions).length +
    Object.keys(practitioner_health_files).length + Object.keys(practitioner_monitoring).length

    const flity = Object.keys(facility_appointments).length + Object.keys(facility_health_files).length +
    Object.keys(facility_questions).length + Object.keys(facility_services).length 

    useEffect(()=>{
        setFQst(flity);
        setCQst(clity);
        setPQst(plity);
    }, [flity, clity, plity, setCQst, setFQst, setPQst])

    return(
        <div>
        </div>
    )

}