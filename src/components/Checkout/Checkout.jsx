import axios from "axios";
import { useFormik } from "formik"
import { useParams } from "react-router-dom";
export default function Checkout() {
  let headers={
    token: localStorage.getItem('userToken')
  }
 let {cartId}=useParams()
 console.log('cartId', cartId)
  async function handleCheckout(formData){
    console.log('Checkout', formData)
    
    axios.post(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}`,
      {shippingAddress: formData},
      {headers:headers,
        params: {url:'http://localhost:5173'}
      })
      .then((response)=>{
  console.log('checkout response data:', response.data)
  console.log('session url:', response.data.session.url)
  location.href=response.data.session.url
      })
      .catch((error)=>{console.log('error',error)})

    }
  let formik=useFormik({
  initialValues:{
   details:'',
   phone:'',
   city:''
  },
  onSubmit:handleCheckout
  })
 return (
 <section className="bg-light py-5">
  <div className="container">
    <div className="row justify-content-center">
      <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5">
        <div className="card border-0 rounded-4 shadow">
          <div className="card-body p-3 p-md-4 p-xl-5">
            <div className="text-center mb-3">
              <h2 className="text-primary fw-bold">Checkout Now</h2>
            </div>
           <h2 className="fs-6 fw-normal text-center text-secondary mb-4">Enter your shipping details</h2>
           <form onSubmit={formik.handleSubmit}>
              <div className="row gy-2 overflow-hidden">
                <div className="col-12">
                  
                </div>
                <div className="col-12">
                  <div className="form-floating mb-3">
                    <input onChange={formik.handleChange} onBlur={formik.handleBlur} type="text" className="form-control rounded-3" name="details" value={formik.values.details} id="details" />
                    <label htmlFor="details" className="form-label">details</label>
                  </div>
                </div>
                <div className="col-6">
                  <div className="form-floating mb-3">
                    <input onChange={formik.handleChange} onBlur={formik.handleBlur} type="tel" className="form-control rounded-3" name="phone" value={formik.values.phone} id="phone"/>
                    <label htmlFor="phone" className="form-label">phone</label>
                    </div>
                </div>
                <div className="col-6">
                  <div className="form-floating mb-3">
                    <input onChange={formik.handleChange} onBlur={formik.handleBlur} type="text" className="form-control rounded-3" name="city" value={formik.values.city} id="city" />
                    <label htmlFor="city" className="form-label">city</label>
                  </div>
                </div>
                <div className="col-3">
                  <div className="d-grid my-3">
                    <button className="btn btn-primary btn-lg rounded-3 fw-semibold" type="submit">Checkout</button>
                  </div>
                </div>
                
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
)
}
