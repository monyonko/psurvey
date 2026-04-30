import React, {useEffect} from "react";
import AnswerSegment from './answer';
import QuestionSegment from './question';
import { GlobalContextState } from "./context";
import * as answerElements from '../client/choices';
import * as docAnswerElements from "../doctor/choices";
import * as facAnswerElements from "../facility/choices";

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


export default function Appoint(props){
    const original = props.props;
    let items = original;
    let total = 0;
    
    const clity = Object.keys(client_appointments).length + Object.keys(client_health_files).length +
    Object.keys(client_monitoring).length + Object.keys(client_questions).length + Object.keys(pet_health).length

    const plity = Object.keys(practicioner_appointments).length + Object.keys(practicioner_questions).length +
    Object.keys(practitioner_health_files).length + Object.keys(practitioner_monitoring).length

    const flity = Object.keys(facility_appointments).length + Object.keys(facility_health_files).length +
    Object.keys(facility_questions).length + Object.keys(facility_services).length 

    const {
        clientState: clientType,
        userAnswersState : myAnswers,
        setQst,
        setFqst, setCQst, setPQst,
        setFinal
    } = GlobalContextState();

    useEffect(()=>{
        setFqst(flity);
        setCQst(clity);
        setPQst(plity);
    }, [flity, clity, plity, setCQst, setFqst, setPQst]);

    // console.log(Object.keys(myAnswers).length);
    
    function getKeyByValue(object, value) {
        return Object.keys(object).find(key => object[key] === value);
    }    

    if (clientType === "client") {
        if (myAnswers.sb === "No"){
            total = total + 1;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.fa))));
        }
        if (myAnswers.sbb === "No"){
            total = total + 2;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.fb))));   
        }
        if (myAnswers.sbc === "No"){
            //get the index of the item
            total = total + 8;
            //const ids = ['sf', 'sbw', 'sbn', 'fc', 'sw', 'sga', 'sh', 'sbe'];
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sf))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sbw))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sbn))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.fc))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sw))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sga))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sh))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sbe))));
        }
        if (myAnswers.sbu === "No"){
            //get the index of the item
            total = total + 4;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sk))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.fr))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sbo))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.fe))));
        }
        if (myAnswers.sn === "Health facility"){
            //get the index of the item
            total = total + 3;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sbg))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sbf))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sbh))));
        }
        if (myAnswers.sbu === "No"){
            //get the index of the item
            total = total + 2;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sbp))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.fg))));

        }
        if (myAnswers.ppp === "No"){
            //get the index of the item
            total = total + 2;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sbr))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.fh))));
        }
        if (myAnswers.sbi === "Yes"){
            //get the index of the item
            total = total + 1;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.ppq))));
            
        }
        if (myAnswers.sbd === "No"){
            //get the index of the item
            total = total + 2;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sbs))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.fi))));
        }
        if (myAnswers.sbu === "No"){
            //get the index of the item
            total = total + 4;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sk))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.fr))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sbo))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.fe))));
        }
        if (myAnswers.sbk === "No"){
            //get the index of the item
            total = total + 8;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sbt))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sbx))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.fk))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.fl))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.fm))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sbv))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.fn))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.fk))));
        }
        if (myAnswers.sbm === "No"){
            //get the index of the item
            total = total + 7;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.fp))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sff))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sfg))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.se))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sby))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sbz))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.fq))));
        }
        if (myAnswers.sff === "Other"){
            //get the index of the item
            total = total + 1;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sfg))));    
        }
        if (myAnswers.sn !== "Stored in health facility"){
            total = total + 2;
            
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sbg))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sbf))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, answerElements.sbh))));

        }

    }
   
    if (clientType === "doctor") {
        if (myAnswers['c'] !== "Under 2 years" || myAnswers['ca'] === "No"){
            //get the index of the item
            total = total + 9;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.ca))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.caa))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.cab))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.cac))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.cad))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.cae))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.caf))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.cag))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.cah))));
        }
        if (myAnswers.d !== "5-Very good"){
            total = total + 1;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.dba))));
            
        }
        if (myAnswers.dbb !== "No"){
            total = total + 1;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.dbc))));
            
        }
        if (myAnswers.dbd !== "No"){
            total = total + 1;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.dbe))));
        }
        if (myAnswers.dbb === "No"){
            total = total + 5;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.dbf))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.dbg))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.dbh))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.dbi))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.dbj))));
        }
        if (myAnswers.h !== "No"){
            total = total + 5;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.he))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.hf))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.hg))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.hh))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.dd))));
        }
        if (myAnswers.h === "No"){
            total = total + 6;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.i))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.ha))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.hb))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.dc))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.hc))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.dd))));
        }
        if (myAnswers.ha !== "No"){
            total = total + 2;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.hb))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.dc))));
        }
        if (myAnswers.hc !== "No"){
            total = total + 1;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.hd))));
        }
        if (myAnswers.he !== "No"){
            total = total + 1;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.hf))));
         
        }
        if (myAnswers.hi !== "No"){
            total = total + 2;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.hj))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.hk))));
          
        }
        if (myAnswers.hi === "No"){
            total = total + 1;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.yd))));
        }
        if (myAnswers.m === "No"){
            total = total + 1;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.md))));
            
        }
        
        if (myAnswers.ho === "No"){
            total = total + 1;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.d))));
          
        }
        if (myAnswers.mb !== "No"){
            total = total + 2;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.hp))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.de))));
        }
        if (myAnswers.hq !== "No"){
            total = total + 2;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.hr))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.hs))));
         
        }
        if (myAnswers.hq === "No"){
            total = total + 1;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.ht))));
           
        }
        if (myAnswers.pa === "No"){
            total = total + 2;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.pb))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.dg))));
        }
        if (myAnswers.pc !== "No"){
            total = total + 2;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.pd))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.pe))));
            
        }
        if (myAnswers.pc === "No"){
            total = total + 1;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.pf))));
            
           
        }
        if (myAnswers.haa === "No"){
            total = total + 1;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.z))));
           
        }
        if (myAnswers.hab !== "No"){
            total = total + 1;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, docAnswerElements.di))));
            
        }

    }
    if (clientType === "facility"){
        if (myAnswers.fa !== ""){
            total = total + 1;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.w))));
        }
        if (myAnswers.y !== "No"){
            total = total + 2;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.aa))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.fb))));
        }
        if (myAnswers.hab === "No"){
            total = total + 2;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.fd))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.za))));

        }
        if (myAnswers.y6 !== "No"){
            total = total + 4;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.i))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.ga))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.gb))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.gc))));
        }
        if (myAnswers['y6'] === "No"){
            total = total + 5;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.gf))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.gg))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.gh))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.gi))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.gj))));
        }
        if (myAnswers['gf'] === "Yes"){
            total = total + 1;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.gg))));
        }
        if (myAnswers['gh'] === "No"){
            total = total + 2;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.gi))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.gj))));
        }
        if (myAnswers['ga'] === "Yes"){
            total = total + 2;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.gb))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.gc))));
        }
        if (myAnswers['gd'] === "No"){
            total = total + 2;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.ge))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.za))));
        }
        if (myAnswers['gk'] === "No"){
            total = total + 1;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.gn))));
            
        }
        if (myAnswers['gk'] === "Yes"){
            total = total + 2;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.gl))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.gm))));
        }
        if (myAnswers['gd'] !== "No"){
            total = total + 2;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.gl))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.gm))));
        }
        if (myAnswers['y2'] === "No"){
            total = total + 1;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.y5))));
           
        }
        if (myAnswers['y3'] === "No"){
            total = total + 3;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.m))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.pc))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.y4))));
        }
        if (myAnswers['y2'] !== "No"){
            total = total + 1;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.fg))));
        }
        if (myAnswers['pd'] !== "No"){
            total = total + 2;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.pe))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.pf))));

        }
        if (myAnswers['pd'] === "No"){
            total = total + 1;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.pg))));
           
        }
        if (myAnswers['h'] !== "No"){
            total = total + 2;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.ha))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.hb))));

        }
        if (myAnswers['h'] === "No"){
            total = total + 1;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.hc))));

        }
        if (myAnswers['y7'] === "No"){
            total = total + 1;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.d))));
        }
        if (myAnswers['m'] === "No"){
            total = total + 2;
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.pc))));
            items = Object.fromEntries(Object.entries(items).filter(([key]) => !key.includes(getKeyByValue(items, facAnswerElements.y4))));
        }
       

    }
    useEffect(()=>{
        setQst(Object.keys(items).length);
    }, [total, setCQst, items, setQst]);

    useEffect(()=>{
        setFinal(total);
    }, [total, setFinal]);
   
   return(
        <div>
        {items ? 
            <div className="karela-client">
            
                <div className="questionnaire_container">
                    
                {
                    Object.keys(items).map((key, index)=>{
                        return(
                        <div className="individualQuestion" key={index}>
                            <span>
                                {index + 1}.
                                <QuestionSegment props={key}/>
                            </span>
                            <AnswerSegment props={items[key]}/>
                        </div>
                        )
                    
                    })
                }
                </div>
        
            </div>
       
        
        : <p></p>
        }
        
           
        </div>
   )
}