import React from "react";
import { GlobalContextState } from "./context";
import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';


export default function SectionTitles(props){
    const {
        userAnswersState : myAnswers,
        clientState: clientType,
         final, cqst, fqst, pqst
    } = GlobalContextState();
    let total;
    const curr = Object.keys(myAnswers).length;
    if (clientType === "client"){
        total = cqst - final;
    }
    if (clientType === "doctor"){
        total = pqst - final;
    }
    if (clientType === "facility"){
        total = fqst - final;
    }
    
    // console.log(total);
    // console.log(curr);
    const percentage = Math.round((curr / total) * 100);
    // console.log(percentage)

    return(
        <div className="titleSectionS">
            {props.props === 3 && 
                <div className="sectionHeaders">
                    <p className="subheading">Basic Section</p>
                    <div className="progressBar" style={{ width: 30, height: 30 }}>
                        <CircularProgressbar value={percentage}
                        text={`${percentage}%`}
                        styles={{
                            trail: {
                                // Trail color
                                stroke: '#d3d3d3',
                            },
                            path: {
                                // Path color
                                stroke: `rgba(220, 77, 1, ${percentage / 100})`,
                            },
                            text: {
                                // Text color
                                fill: '#000',
                                // Text size
                                fontSize: '30px',
                                fontWeight : 600,
                              }
                            }}/>
                    </div>
                </div>}
            {props.props === 4 && 
                <div className="sectionHeaders">
                    <p className="subheading">Appointment Section</p>
                    <div className="progressBar" style={{ width: 30, height: 30 }}>
                        <CircularProgressbar value={percentage}
                        text={`${percentage}%`}
                        styles={{
                            trail: {
                                // Trail color
                                stroke: '#d3d3d3',
                            },
                            path: {
                                // Path color
                                stroke: `rgba(220, 77, 1, ${percentage / 100})`,
                            },
                            text: {
                                // Text color
                                fill: '#000',
                                // Text size
                                fontSize: '30px',
                                fontWeight : 600,
                              }
                            }}/>
                    </div>
                </div>}
            {props.props === 5 && 
                <div className="sectionHeaders">
                    <p className="subheading">Document Section</p>
                    <div className="progressBar" style={{ width: 30, height: 30 }}>
                        <CircularProgressbar value={percentage}
                        text={`${percentage}%`}
                        styles={{
                            trail: {
                                // Trail color
                                stroke: '#d3d3d3',
                            },
                            path: {
                                // Path color
                                stroke: `rgba(220, 77, 1, ${percentage / 100})`,
                            },
                            text: {
                                // Text color
                                fill: '#000',
                                // Text size
                                fontSize: '30px',
                                fontWeight : 600,
                              }
                            }}/>
                    </div>
                </div>}
            {props.props === 6 && 
                <div className="sectionHeaders">
                    <p className="subheading">Monitoring Section</p>
                    <div className="progressBar" style={{ width: 30, height: 30 }}>
                        <CircularProgressbar value={percentage}
                        text={`${percentage}%`}
                        styles={{
                            trail: {
                                // Trail color
                                stroke: '#d3d3d3',
                            },
                            path: {
                                // Path color
                                stroke: `rgba(220, 77, 1, ${percentage / 100})`,
                            },
                            text: {
                                // Text color
                                fill: '#000',
                                // Text size
                                fontSize: '30px',
                                fontWeight : 600,
                              }
                            }}/>
                    </div>
                </div>}
            {props.props === 7 && 
                <div className="sectionHeaders">
                    <p className="subheading">Pet Section</p>
                    <div className="progressBar" style={{ width: 30, height: 30 }}>
                        <CircularProgressbar value={percentage}
                        text={`${percentage}%`}
                        styles={{
                            trail: {
                                // Trail color
                                stroke: '#d3d3d3',
                            },
                            path: {
                                // Path color
                                stroke: `rgba(220, 77, 1, ${percentage / 100})`,
                            },
                            text: {
                                // Text color
                                fill: '#000',
                                // Text size
                                fontSize: '30px',
                                fontWeight : 600,
                              }
                            }}/>
                    </div>
                </div>
            }
            
        </div>
    )
}