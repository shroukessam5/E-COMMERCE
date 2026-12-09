import axios from "axios"
import { createContext } from "react"
import { useState } from "react"
function getHeaders(){
  return { token: localStorage.getItem('userToken') }
}
export let cartContext=createContext()
export default function CartContextProvider(props){
  let [cartNumber,setCartNumber]=useState(0);

 
 async function addProductToCart(productId){
   return axios.post('https://ecommerce.routemisr.com/api/v1/cart',
    {productId: productId},
    {headers: getHeaders()})
    .then((response)=>{
       setCartNumber(response.data.numOfCartItems)
       return response
    })

    .catch((error)=>error)
  }
 
  
async function getProductToCart(){
   return axios.get('https://ecommerce.routemisr.com/api/v1/cart',
    {headers: getHeaders()})
    .then((response)=>{
       setCartNumber(response.data.numOfCartItems)
       return response
    })
    .catch((error)=>error)
  }
 

  async function deleteProductFromCart(productId){
   return axios.delete(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
    {headers: getHeaders()})
    .then((response)=>{
       setCartNumber(response.data.numOfCartItems)
       return response
    })
    .catch((error)=>error)
  }


 async function updateProductInCart(Id, count){
   return axios.put(`https://ecommerce.routemisr.com/api/v1/cart/${Id}`,
    {count:count},
    {headers: getHeaders()})
    .then((response)=>response)
    .catch((error)=>error)
  }



    return<cartContext.Provider value={{addProductToCart , getProductToCart , deleteProductFromCart , updateProductInCart, cartNumber, setCartNumber}}>
     {props.children}
    </cartContext.Provider>
}