/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react"
import axios from "axios"
import Loader from "../Loader/Loader"

export default function Brands() {
  const [brands, setBrands] = useState([])
  const [isLoading, setLoading] = useState(true)

  async function getBrands(){
    await axios.get('https://ecommerce.routemisr.com/api/v1/brands')
    .then((response)=>{
      console.log('brands: ', response.data.data)
      setBrands(response.data.data)
      setLoading(false)
    })
    .catch((error)=>{
      console.log('error', error)
      setLoading(false)
    })
  }

  useEffect(()=>{
    getBrands()
  }, [])

  return (
    <>
      <h2 className="text-secondary p-4 text-center">All Brands</h2>
      <div className="container">
        {
          !isLoading ?
          <div className="row g-4">
            {brands.map((brand)=>{
              return (
                <div key={brand._id} className="col-6 col-md-4 col-lg-3">
                  <div className="card text-center h-100 shadow-sm">
                    <img src={brand.image} className="card-img-top p-3" alt={brand.name} />
                    <div className="card-body">
                      <h5 className="card-title text-info">{brand.name}</h5>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          : <Loader/>
        }
      </div>
    </>
  )
}