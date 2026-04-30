import React from "react";
import { pet_health } from "../client/questions";
import Appoint from "./appoint";

export default function Pets(){
    return(
        <div className="indiv">
            <div className="sectionBody">
                <Appoint props={pet_health}/>
               
            </div>          
        </div>
    )
}