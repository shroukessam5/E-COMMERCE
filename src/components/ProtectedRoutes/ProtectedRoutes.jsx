/* eslint-disable no-unused-vars */
import { Navigate } from "react-router-dom"
import { userContext } from "../../context/userContext"
export default function ProtectedRoutes(props) {

  if(localStorage.getItem('userToken')!==null){
    return props.children
  }
  else{
    return <Navigate to={'/login'}/>
  }
}