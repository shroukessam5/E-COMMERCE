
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
          <h3 className="fw-bold text-primary mb-0">Shopping Cart</h3>
          
        </div>
        {cartproduct?.products?.map((item)=>{
         return(
          <div key={item.product.id} className="card border-0 rounded-4 shadow-sm mb-4">
          <div className="card-body p-4">
            <div className="row d-flex justify-content-between align-items-center">
              <div className="col-md-2 col-lg-2 col-xl-2">
                <img src={item.product.imageCover} className="img-fluid rounded-4 p-1" alt="Cotton T-shirt" />
              </div>
              <div className="col-md-3 col-lg-3 col-xl-3">
                <p className="fw-semibold text-dark mb-2">{item.product.title}</p>
              </div>
              <div className="col-md-3 col-lg-3 col-xl-2 d-flex">
                <button onClick={()=>{updateProduct(item.product.id, item.count-1)}} className="btn btn-outline-primary btn-sm rounded-circle mx-1">
                  <i className="fas fa-minus" />
                </button>
                <input id="form1" min={0} name="quantity" value={item.count} type="number" className="form-control form-control-sm" />
                <button onClick={()=>{updateProduct(item.product.id, item.count+1)}} className="btn btn-link px-2">
                  <i className="fas fa-plus" />
                </button>
              </div>
              <div className="col-md-3 col-lg-2 col-xl-2 offset-lg-1">
                <h5 className="mb-0 fw-bold text-primary">{item.price} EGP</h5>
              </div>
              <div className="col-md-1 col-lg-1 col-xl-1 text-end">
                <a onClick={()=>{deleteProduct(item.product.id)}} href="#!" className="btn btn-outline-danger btn-sm rounded-3"><i className="fas fa-trash fa-lg" /></a>
              </div>
            </div>
          </div>
        </div>
        
         )
        })}
       </div>
    </div>
  </div>
  :
  <h1 className="text-success text-center my-5">There is no data</h1>
  }
  
</section>

<div className="card text-center mt-5 border-0 shadow rounded-4 overflow-hidden" style={{width: '18rem'}}>
  <div className="card-body">
    <h3 className="card-title my-3 fw-bold text-primary">Summary</h3>
    <hr />
    <h5 className="card-text fw-bold text-dark">Total Price: {cartproduct?.totalCartPrice} EGP </h5>
    <Link to={`/checkout/${cartId}`} className="btn btn-primary w-100 rounded-3 my-3 fw-semibold">Go To Checkout</Link>
  </div>
</div>


</div>
  )
}
