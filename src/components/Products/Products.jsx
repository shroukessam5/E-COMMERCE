import { useContext, useState, useEffect } from "react"
import { Link, useSearchParams } from "react-router-dom"
import axios from "axios"
import Loader from "../Loader/Loader"
import { cartContext } from "../../context/cartContext"
import toast from "react-hot-toast"
import CategorySlider from "../CategorySlider/CategorySlider"

export default function Products() {

  let { addProductToCart } = useContext(cartContext)

  let [searchParams] = useSearchParams();
  let searchValue = searchParams.get('search') || '';

  async function addProduct(productId) {
    let response = await addProductToCart(productId)
    console.log('response', response)

    if (response?.data?.status == 'success') {
      toast.success(response.data.message)
    }
    else {
      toast.error(response?.response?.data?.message || 'Something went wrong')
    }
  }

  const [product, setProduct] = useState([])
  const [isLoading, setLoading] = useState(true)

  async function getProducts() {
    await axios.get('https://ecommerce.routemisr.com/api/v1/products')
      .then((response) => {
        console.log('response: ', response.data.data)
        setLoading(false)
        setProduct(response.data.data)
      })
      .catch((error) => {
        console.log('error', error)
        setLoading(false)
      })
  }

  useEffect(() => {
    getProducts();
  }, [])

  let filteredProducts = product.filter((productInfo) => {
    return (
      productInfo.title.toLowerCase().includes(searchValue.toLowerCase()) ||
      productInfo.category.name.toLowerCase().includes(searchValue.toLowerCase())
    )
  })

  return (
    <>
      <h2 className="text-center fw-bold text-dark my-4">Shop Popular Category</h2>

      <CategorySlider />

      <h2 className="text-center fw-bold text-dark my-5">All Products</h2>

      <div className="container">

        {!isLoading ?

          filteredProducts.length > 0 ?

            <div className="row g-4 pb-5">

              {filteredProducts.map((productInfo) => {
                return (
                  <div key={productInfo.id} className="col-6 col-md-4 col-lg-3">

                    <div className="card h-100 border rounded-3 shadow-sm overflow-hidden">

                      <Link to={`/productDetails/${productInfo.id}`} className="text-decoration-none text-dark">

                        <div className="ratio ratio-1x1 bg-light p-3">
                          <img
                            src={productInfo.imageCover}
                            className="w-100 h-100 object-fit-contain"
                            alt={productInfo.title}
                          />
                        </div>

                        <div className="card-body text-start">

                          <span className="text-primary small fw-semibold d-block mb-2">
                            {productInfo.category.name}
                          </span>

                          <span className="d-block fw-bold text-dark mb-2">
                            {productInfo.title.split(' ').slice(0, 3).join(' ')}
                          </span>

                          <div className="text-primary small mb-2">
                            <i className="fas fa-star text-warning me-1"></i>
                            {productInfo.ratingsAverage}
                            <span className="text-secondary ms-1">
                              ({productInfo.ratingsQuantity})
                            </span>
                          </div>

                          <div className="fw-bold text-primary">
                            {productInfo.price} EGP
                          </div>

                        </div>

                      </Link>

                      <div className="card-body pt-0 mt-auto">
                        <button
                          onClick={() => { addProduct(productInfo.id) }}
                          className='btn btn-primary w-100 fw-semibold'
                        >
                          <i className="fas fa-shopping-cart me-2"></i>
                          Add To Cart
                        </button>
                      </div>

                    </div>

                  </div>
                )
              })}

            </div>

            :

            <h4 className="text-center text-primary py-5">
              No products found
            </h4>

          :

          <Loader />

        }

      </div>
    </>
  )
}
