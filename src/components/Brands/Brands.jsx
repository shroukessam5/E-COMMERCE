import { useEffect, useState } from "react"
import axios from "axios"
import Loader from "../Loader/Loader"
import './Brands.module.css'

export default function Brands() {
  const [brands, setBrands] = useState([])
  const [isLoading, setLoading] = useState(true)

  async function getBrands() {
    await axios.get('https://ecommerce.routemisr.com/api/v1/brands')
      .then((response) => {
        console.log('brands: ', response.data.data)
        setBrands(response.data.data)
        setLoading(false)
      })
      .catch((error) => {
        console.log('error', error)
        setLoading(false)
      })
  }

  useEffect(() => {
    getBrands()
  }, [])

  return (
    <section className="bg-light py-4">
      <h2 className="text-primary fw-bold p-4 text-center">Explore Our Brands</h2>
      <p className="text-secondary text-center mb-4">
        Discover your favorite brands
      </p>
      <div className="container">
        {
          !isLoading ?
            <div className="row g-4 justify-content-center">
              {brands.map((brand) => {
                return (
                  <div key={brand._id} className="col-6 col-md-4 col-lg-3">
                    <div className="card text-center h-100 border-0 rounded-4 shadow brand-card">
                      <img src={brand.image} className="card-img-top p-3" alt={brand.name} style={{ height: '170px', objectFit: 'contain' }}/>
                      <div className="card-body">
                        <h5 className="card-title text-primary fw-bold">{brand.name}</h5>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
            : <Loader />
        }
      </div>
    </section>
  )
}
