import React, {useEffect, useState, useRef} from "react";
import "../App.css";
import MyAppointments from "./all_appointments";
import IHealth from "./all_healthfiles";
import IMonitoring from "./all_monitoring";
import IQustions from "./all_individual";
import Pets from "./all_pets";
import {GlobalContextState} from "./context";
import { useNavigate } from "react-router";
import SectionTitles from "./sectionTitles";
import FinalRemarks from "./final_remarks";
//import { AES} from "crypto-js";

import Verification from "./verification";
import FacilityDetails from "./facilitydetails";
import MyComponent from "./medicineSectors";





export default function Section(props) {
    const item = props.props;
    const pos = useRef(2);
    const disable  = "true";
    const [isUser, setUser] = useState(false);
    const [click, setClicked] = useState(false);
    const [clear, setClear] = useState(false);
    const [back, isBack] = useState(false);
    const navigate = useNavigate();
    const {
        clientState: clientType,
        userAnswersState: myAnswers,
        userState: user,
        dispatch,
    } = GlobalContextState();

    useEffect(()=>{
        dispatch({
            type:"RESET",
            action: null
        })
    }, [clear, dispatch]);

    useEffect(()=>{
        if(user !== ""){
            setUser(true);
        }
    }, [user]);   
    useEffect(()=>{
        if (isUser !== false){
            pos.current = pos.current + 1;
            setUser(!user);
        }
    }, [isUser, user])
    // console.log(user);
    useEffect(()=>{
        if (click === true){
            if (pos.current < 9){
                pos.current = pos.current + 1;
            }
        }
        setClicked(false);
    },[click])
    useEffect(()=>{
        if (back === true){
            if (pos.current > 3 || pos.current < 8){
                pos.current = pos.current - 1;
            }
        }
        isBack(false);
    }, [back]);

    // useEffect(()=>{
    //     if(isUser === true){
    //         pos.current = pos.current + 1;
    //     }
    // }, [isUser]);

    // function encryptEmail(user){
    //     return AES.encrypt(JSON.stringify(user), 'lgPklH6)1Ijw').toString();
    // }

  
    

    function sendResults(){
        //send the results
        if (clientType.toString === "facility"){
            fetch('https://www.survey.karelatech.com/93c044cf-0483-422f-92ad-0de2534d56e7/facilityresponds', {
                method: 'PUT',
                mode: "cors",
                redirect:"error",
                headers:{
                    "Content-Type":"application/json"
                },
                body: JSON.stringify({key: user,
                    type: clientType,
                    value: myAnswers}),
            }).then((response) => {
                alert('Responses received');
            })

        }
        else if (clientType === "medic"){
            fetch('https://www.survey.karelatech.com/93c044cf-0483-422f-92ad-0de2534d56e7/medicresponds', {
                method: 'PUT',
                mode: "cors",
                redirect:"error",
                headers:{
                    "Content-Type":"application/json"
                },
                body: JSON.stringify({key: user,
                    type: clientType,
                    value: myAnswers}),
            }).then((response) => {
                alert('Responses received');
            })

        }
        else{
            fetch('https://www.survey.karelatech.com/93c044cf-0483-422f-92ad-0de2534d56e7/useresponds/', {
                method: 'PUT',
                mode: "cors",
                redirect:"error",
                headers:{
                    "Content-Type":"application/json"
                },
                body: JSON.stringify({key: user,
                    type: clientType,
                    value: myAnswers
                }),
            }).then((response) => {
                alert('Responses received');
                
            })
        }
    }
    function handleBackBtn(event){
        event.preventDefault();
        isBack(true);
    }

    function letsMove(event){
        event.preventDefault();
        setClicked(true);
    }

    function handleClick(event){
        event.preventDefault();
        sendResults();
        setClear(!clear);
        navigate('/premature');
    }
    function finallyA(){
        sendResults();
        setClear(!clear);
        navigate('/kwaheri');
    }
    // console.log(pos.current);

    
    
    if (item){
        return(
            <div>
                <div className="section-container">
                    <div className="containerHeader">
                        <span className="firstSection">
                            <p className="companyName">KARELA</p>
                            <p className="user">{clientType}</p>
                        </span>
                        <div className="heading">
                            <p> Improving specialist access, one physician at a time</p> 
                        </div>  
                    </div>
                    <div className="individualContainer">
                        <div className="titleSection">
                            {user !== "" && <SectionTitles props={pos.current}/>}
                        </div>

                    </div>
                
                    <div className="bodySection">
                       
                        {pos.current === 2 && clientType !== "doctor" && clientType !== "facility" && <Verification/>}
                        {pos.current === 2 && clientType==="doctor" && <MyComponent/>}
                        {pos.current === 2 && clientType==="facility" && <FacilityDetails/>}
                        {pos.current === 3 && user !== "" && <IQustions props={clientType}/>}
                        {pos.current === 4 && user !== "" && <MyAppointments props={clientType}/>}
                        {pos.current === 5 && user !== "" && <IHealth props={clientType}/>}
                        {pos.current === 6 && user !== "" && <IMonitoring props={clientType}/>}
                        {pos.current === 7 && clientType === "client" && <Pets/>}
                        {pos.current === 7 && clientType !== "client" && <FinalRemarks/>}
                        {pos.current === 8 && clientType === "client" && <FinalRemarks/>}
                    </div>
                
                    <div className="whatsNext">
                        {pos.current > 3 && pos.current < 8 && user !== "" && clientType === "client" && <button className="backButton" onClick={handleBackBtn}> Back </button>}
                        {pos.current > 3 && pos.current < 7 && user !== "" && clientType !== "client" && <button className="backButton" onClick={handleBackBtn}> Back </button>}
                        {pos.current > 4 && user !== "" && clientType === "client"}
                        {pos.current === 6 && user !== "" && clientType !== "client" && <button className="submitField finalSubmit" onClick={finallyA} >Submit</button>}
                        {pos.current === 7 && user !== "" &&clientType === "client" && <button className="finalSubmit" onClick={finallyA}>Submit</button>}
                        {pos.current > 2 && user !== "" && pos.current < 6 && clientType !== "client" &&
                            <div className="fretzel">
                                <button className="premSubmit" onClick={handleClick}>Premature submit</button>
                                <button className="nextbutton" onClick={letsMove} disable={disable}>Next section</button>     
                            </div>
                        }
                        {pos.current > 2 && user !== "" && pos.current < 7 && clientType === "client" &&
                            <div className="fretzel">
                                <button className="premSubmit" onClick={handleClick}>Premature submit</button>
                                <button className="nextbutton" onClick={letsMove} disable={disable}>Next section</button>     
                            </div>
                        }
                        
                        
                    </div>
                </div>
                                
            </div>                   
        )
    }
}