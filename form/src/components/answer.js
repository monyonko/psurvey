import React, {useState, useEffect, useCallback} from "react";
//import Choice from "./individual";
import "../App.css";
import { GlobalContextState } from "./context";

export default function AnswerSegment(props){
        const {
            userAnswersState: myAnswers,
            userAnswersDispatch,
        } = GlobalContextState();
        const [answer, setAnswer] = useState();
        const [ansKey, setAnsKey] = useState("");
        const populateArray = useCallback(()=>{
             userAnswersDispatch({
                type: "UPDATE",
                payload: {
                    key: ansKey,
                    value: answer
                },
            });
        }, [userAnswersDispatch, ansKey, answer])

        const storeInArray = useCallback(()=>{
            myAnswers[ansKey] = answer;
        }, [myAnswers, ansKey, answer])
        useEffect(()=>{
            if(ansKey){
                storeInArray();
            }
        }, [answer, ansKey, storeInArray]);
        useEffect(()=>{
            if (ansKey){
                populateArray();
            }
        }, [answer, ansKey, populateArray]);

        
       

        function getInputAnswer(event){
            event.preventDefault();
            setAnsKey(event.target.name);
            setAnswer(event.target.value);
            
        }
        const response = Object.values(props.props).length;
        if (response > 0){
            return(
            <div>
            {
                Object.keys(props.props).map((key, index)=>{
                    if (props.props[key].length > 0 )
                    {
                        return( 
                            <div className="_choice" key={index}>
                                {  
                                    Object.keys(props.props[key]).map((k, index)=>{
                                        return(
                                            <div className="sectionAnswers" key={index}>    
                                                <input type="radio" value={(props.props[key])[k]} onChange={getInputAnswer} name={key} checked={myAnswers[key] === (props.props[key])[k]}/> {(props.props[key])[k]}
                                            </div>
                                        )
                                    })    
                                }
                                    
                            </div>    
                        )
                    } 
                    return(
                        <div className="openendedans" key={index}>
                            <textarea onChange={getInputAnswer} name={key}  value={myAnswers[key]} className="handwrittenResponse"/>
                        </div>
                    )
                    

                    })
            }
            </div>
            )
        }
           
           
}
