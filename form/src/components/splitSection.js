import React from "react";
import AnswerSegment from "./answer";
import QuestionSegment from "./question";

export default function SplitSection(props){
    //console.log(props)
    return(
        <div>
        {
            Object.keys(props).map((key, index)=>{
              return(
                <div className="individualQuestion">
                  <QuestionSegment props={key}/>
                  <AnswerSegment props={facility_questions[key]}/>
                </div>
              )
             
            })
          }
        </div>
    )
}
