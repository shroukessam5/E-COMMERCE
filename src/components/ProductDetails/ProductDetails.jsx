/* eslint-disable no-unused-vars */
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useContext } from 'react';
import { cartContext } from '../../context/cartContext';
import toast from 'react-hot-toast';
export default function ProductDetails() {

   let {addProductToCart} =useContext(cartContext)
    async function addProduct(productId){
       let response=await addProductToCart(productId)
       console.log('response', response)
       if(response?.data?.status=='success'){
      toast.success(response.data.message)
     }
     else{
      toast.error(response?.response?.data?.message || 'Something went wrong')
     }
    }

  let {id} = useParams();   
  const [details, setDetails] = useState(null) 
  

  useEffect( ()=>{
    function getProductDetails(){
    axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`) 
    .then( (response)=>{
      console.log(response.data.data);
      setDetails(response.data.data);
    } )
    .catch( (error)=>{console.log('error',error);} )
  }
    getProductDetails();
  } , [id])
  return (
<div className='d-flex flex-wrap justify-content-center align-items-center my-3 gap-4'>
      <div className='w-25'>
        <img src={details?.imageCover} alt={details?.title} className='w-100' />
     </div>
      <div className='w-50'>
        <h1>{details?.title}</h1>  
        <p>{details?.description}</p>
        <p>{details?.category.name}</p>
        <div className="d-flex justify-content-between my-2">
        <span>{details?.price} EGP</span>
        <span>{details?.ratingsQuantity}<i className="fas fa-star text-warning"></i></span>
        </div>
        <button onClick={()=>{addProduct(details?.id)}} className='btn bg-info text-white p-2 w-100'>Add To Cart</button>
      </div>

    </div>
  )
}
