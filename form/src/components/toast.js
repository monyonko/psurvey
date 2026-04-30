import React from 'react';
import {toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
  

let notify = (props)=>{
    toast.configure();
    toast(props,
        {position: toast.POSITION.BOTTOM_CENTER})
}
export default notify;