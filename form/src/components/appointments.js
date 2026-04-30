import React, {Component} from "react";
import { facility_appointments } from "../facility/questions";
import {facility_keys} from "../facility/choices";
import QuestionSegment from "./question";
import * as answerElements from '../facility/choices';

export default class Appointment extends Component{
    constructor(props) {
        super(props);
        this.state = {
            data: this.props.props,
            keys : Object.keys(answerElements)
          };
      }
    
    render(){
        return(
            <div>
               <p>{(this.state.data.toString().slice(5,-1)).replace(/['"]+/g, '')}</p>      
            </div>

                   
                   
        )
    }
}