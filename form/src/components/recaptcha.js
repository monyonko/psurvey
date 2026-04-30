import React, { useRef, useState} from "react";
import ReCAPTCHA  from "react-google-recaptcha";
import { useNavigate } from "react-router";
import {AES} from "crypto-js";



const Recaptcha = () => {
    const captchaRef = useRef(null);
    const [token, setToken] = useState();

    const navigate = useNavigate();
    const myInput = encryptEmail(process.env.REACT_APP_SECRET_KEY);
    const mySth = process.env.ENCRYPT_KEY;

    
    function encryptEmail(user){
        return AES.encrypt(JSON.stringify(user), 'lgPklH6)1Ijw').toString();
    }
    async function sendToken(){
        await fetch('/notRobot', {
            method: 'POST',
            redirect:"error",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify({
                "token": token,
                "inputVal": myInput,
                "sth": mySth
            }),
            }).then(response=> response.json()).then( (data) => {
                //console.log(data);
                //console.log(data.status)
                if (data.status === "200"){
                    navigate('/section');
                }

            })

    }
    function handleSubmit(event){
        event.preventDefault();
        setToken(captchaRef.current.getValue());
        if (token){
           sendToken();
        }
        //console.log(token);
        captchaRef.current.reset();
        navigate('/section');
    }
   
      return(

        <div className="recaptchaContainer">
            <form className="recaptcha" onSubmit={handleSubmit}>
                <ReCAPTCHA
                sitekey={process.env.REACT_APP_SITE_KEY}
                ref={captchaRef}
                />
                <input type="submit" className="submitField"/>
            </form>
        </div>

      )

}
export default Recaptcha;

