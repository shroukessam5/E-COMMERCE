/* eslint-disable no-unused-vars */
import {useState } from "react";
import { userContext } from "./userContext";
export default function UserContextProvider(props){
    let [isLogin,setLogin]=useState(()=>{
        return localStorage.getItem('userToken');
    });
    
    return(
    <userContext.Provider value={{isLogin,setLogin}}>
     {props.children}
    </userContext.Provider>
    );
}
