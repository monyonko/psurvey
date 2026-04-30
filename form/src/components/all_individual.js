
import { facility_questions } from "../facility/questions";
import { client_questions } from "../client/questions";
import { practicioner_questions } from "../doctor/questions";
import Appoint from "./appoint";


export default function IQustions(props){
    const item = props.props;

    const identification = {facility : facility_questions,
    doctor : practicioner_questions, client : client_questions}
   

   

    
    return(
        <div className="indiv">
            <div className="sectionBody">
                <Appoint props={identification[item]}/>
               
            </div>
            
                    
        </div>
           
)
}