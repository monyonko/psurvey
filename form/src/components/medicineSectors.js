import React, { useState, useEffect } from 'react';
import { GlobalContextState } from './context';
import {v4 as uuidv4} from 'uuid';
import axios from "axios";
import {AES} from "crypto-js";


export default function MyComponent(props){
    // const receivedCategory = props.props;
    const [email, setEmail] = useState();
    const [facility, setFacility] = useState();
    const [regNo, setRegNo] = useState();
    const [sector, setSector] = useState();
    const [move, setMove] = useState(false);
    const [ color, setColor] = useState('blue');
    const [ip, setIP] = useState("");
    const [additionalSector, setAdditionalSectorSector] = useState();
    let generatedIdentification;
    
    const{
        clientState: clientType,
        userDispatch
    } = GlobalContextState();

    const getData = async () => {
        const res = await axios.get("https://api.ipify.org/?format=json");
        setIP(res.data.ip);
    };

    useEffect(() => {
        //passing getData method to the lifecycle method
        getData();
    }, [color]);

    useEffect(()=>{
        userDispatch({
            type: "MY_EMAIL",
            payload: ip,
        })
    }, [move, ip, userDispatch]);
    async function verify(item){
        let response = await fetch('/createMedic', {
            method: 'POST',
            mode: "cors",
            redirect:"error",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify({"email": item,
            "id":generatedIdentification,
            "type":clientType,
            "sector": sector,
            "facility": facility,
            "regNo": regNo
        })
        })
        let p = await response.json();
        // console.log(p);
        if (p.status === 200){
            setMove(true);
        }
        else if(p.status === 500){
            alert(p.message);
        }
        else{
            alert(p.message);
        }
    }
    function encryptEmail(user){
        return AES.encrypt(JSON.stringify(user), 'lgPklH6)1Ijw').toString();
    }
    function generateId(){
        return uuidv4();
    }
    generatedIdentification = generateId();

    function handleChange(event){
        event.preventDefault();
        setSector(event.target.value)   
    }
    function handleSubmit(event){
        event.preventDefault();
        (color === 'blue') ? setColor('green') : setColor('blue');
        if (!sector){
            alert("Please select your sector")
        }
        if (!email){
            setEmail(ip);
        }
        if (!facility){
            setFacility("blank");
        }
        if (!regNo){
            setRegNo("blank");

        }
        verify(ip);
        event.target.reset();
    } 
    function getdoulafacility(event){
        setFacility(event.target.value);
    }
    function getmedic(event){
        setRegNo(encryptEmail(event.target.value));
    }
    function getOther(event){
        setAdditionalSectorSector(event.target.value)
    }
  
    return(
        <div className="medicDetails">
            <form onSubmit={handleSubmit} className="mainEnclosing">
                <div className="formContents">
                    <label > Sector</label><br/>
                    <select name="medics" id="medic" onChange={handleChange}> 
                        <option value="blank"></option>               
                        <option value="doctor">Medicine and Surgery</option>
                        <option value="dentist">Dentistry</option>
                        <option value="nurse">Nursing</option>
                        <option value="vet">Veterinary Medicine</option>
                        <option value="pharmacist">Pharmacy</option>
                        <option value="nutritionist">Nutrition</option>
                        <option value="physiotherapist">Physiotherapy</option>
                        <option value="doula">Maternal Care [doula or midwife]</option>
                        <option value="other">Other</option>
                    </select>
                </div>

                {sector === "other" && <div className="formContents">
                    <label>Sector</label>
                    <input onChange={getOther} type="text" title={additionalSector}/>
                </div>}
                {sector === "doula" && <div className="formContents">
                        <label>Facility attached</label>
                        <input onChange={getdoulafacility} type="text" placeholder="medical facility"/>
                </div>}
                {sector !== "" && sector !== "other" && sector !== "doula" && 
                <div className="formContents">
                        <label>Registration Number</label><br/>
                        <input onChange={getmedic} type="text"/>
                        <p>This is entirely optional. The number will be used to validate the position taken by the respondent.</p>
                </div>}
                

                <input type="submit" className="submitkk submitField" value="Submit"/>
            </form>
            
        </div>
    )
  
    }