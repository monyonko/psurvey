import React from "react";
import "../App.css";

export default class Choice extends React.Component{
   
    render(){
        return(
        <div className="single_choice">
            <input type="radio" value="g" name="gender" /> {this.props}
        </div>
    )
}
}