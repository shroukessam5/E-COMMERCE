/* eslint-disable no-unused-vars */
import { useContext, useEffect , useState } from "react"
import { Link } from "react-router-dom"
import { cartContext } from "../../context/cartContext"

export default function Carts() {
 let [cartId,setCartId]=useState(null);
 let [cartproduct,setCartProduct]=useState(null)

  let {getProductToCart,deleteProductFromCart,updateProductInCart,setCartNumber}=useContext(cartContext)
 useEffect(()=>{
  async function getProduct() {
    let response=await getProductToCart()
    console.log('response', response)
    setCartProduct(response.data.data)
    setCartId(response.data.cartId)
  }
 getProduct()
  // eslint-disable-next-line react-hooks/exhaustive-deps
},[])
async function deleteProduct(Id) {
    console.log(Id);
    let response=await deleteProductFromCart(Id)
    console.log('response', response)
    setCartProduct(response.data.data)
  }

  async function updateProduct(Id,count) {
    let response=await updateProductInCart(Id,count)
    console.log('response', response?.data?.data)
    setCartProduct(response?.data?.data)
  }


  return (
<div className="d-flex flex-wrap justify-content-center align-items-start">
 <section className="h-100 w-75">
  {
   cartproduct?.products?.length > 0 ? 
   <div className="container h-100 py-5">
    <div className="row d-flex justify-content-center align-items-center h-100">
      <div className="col-10">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="fw-normal mb-0">Shopping Cart</h3>
          
        </div>
        {cartproduct?.products?.map((item)=>{
         return(
          <div key={item.product.id} className="card rounded-3 mb-4">
          <div className="card-body p-4">
            <div className="row d-flex justify-content-between align-items-center">
              <div className="col-md-2 col-lg-2 col-xl-2">
                <img src={item.product.imageCover} className="img-fluid rounded-3" alt="Cotton T-shirt" />
              </div>
              <div className="col-md-3 col-lg-3 col-xl-3">
                <p className="lead fw-normal mb-2">{item.product.title}</p>
              </div>
              <div className="col-md-3 col-lg-3 col-xl-2 d-flex">
                <button onClick={()=>{updateProduct(item.product.id, item.count-1)}} className="btn btn-link px-2">
                  <i className="fas fa-minus" />
                </button>
                <input id="form1" min={0} name="quantity" value={item.count} type="number" className="form-control form-control-sm" />
                <button onClick={()=>{updateProduct(item.product.id, item.count+1)}} className="btn btn-link px-2">
                  <i className="fas fa-plus" />
                </button>
              </div>
              <div className="col-md-3 col-lg-2 col-xl-2 offset-lg-1">
                <h5 className="mb-0">{item.price} EGP</h5>
              </div>
              <div className="col-md-1 col-lg-1 col-xl-1 text-end">
                <a onClick={()=>{deleteProduct(item.product.id)}} href="#!" className="text-danger"><i className="fas fa-trash fa-lg" /></a>
              </div>
            </div>
          </div>
        </div>
        
         )
        })}
        
        <div className="card mb-4">
          <div className="card-body p-4 d-flex flex-row">
            <div data-mdb-input-init className="form-outline flex-fill">
              <input type="text" id="form1" className="form-control form-control-lg" />
              <label className="form-label" htmlFor="form1">Discound code</label>
            </div>
            <button type="button" data-mdb-button-init data-mdb-ripple-init className="btn btn-outline-warning btn-lg ms-3">Apply</button>
          </div>
        </div>
       </div>
    </div>
  </div>
  :
  <h1 className="text-success text-center my-5">There is no data</h1>
  }
  
</section>

<div className="card text-center mt-5" style={{width: '18rem'}}>
  <div className="card-body">
    <h3 className="card-title my-3">Summary</h3>
    <hr />
    <h5 className="card-text">Total Price: {cartproduct?.totalCartPrice} EGP </h5>
    <Link to={`/checkout/${cartId}`} className="btn btn-warning my-3">Go To Checkout</Link>
  </div>
</div>


</div>
  )
}
