/* eslint-disable no-unused-vars */
// import img from '../../assets/images'
import { useContext } from "react"
import { NavLink, useNavigate } from "react-router-dom"
import { userContext } from "../../context/userContext";
import { cartContext } from "../../context/cartContext";

export default function Navbar() {
  let {cartNumber}= useContext(cartContext)
  let navigate=useNavigate();
  let {isLogin , setLogin}=useContext(userContext)
  function logOut(){
    localStorage.removeItem('userToken');
    setLogin(null);
    navigate('/login')
  }
  
  return (
  <nav className="bg-dark-subtle px-3 shadow-sm">
    <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center container">
     <ul className="d-flex flex-column flex-lg-row align-items-lg-center list-unstyled mb-0 py-3">
        {isLogin ? (
          <>
            <li><NavLink to={''} className="text-decoration-none p-2">Products</NavLink></li>
            <li>
              <NavLink to={'carts'} className="text-decoration-none p-2 position-relative">Carts
                <span className="text-dark badge bg-warning rounded-circle position-absolute top-0 start-100 translate-middle">{cartNumber}</span>
              </NavLink>
            </li>
            <li><NavLink to={'brands'} className="text-decoration-none p-2">Brands</NavLink></li>
            <li><NavLink to={'allorders'} className="text-decoration-none p-2">Orders</NavLink></li>
            <li><button onClick={logOut} className="btn btn-link text-decoration-none p-2 mt-lg-3">Logout</button></li>
          </>
        ) : (
          <>
            <li><NavLink to={'register'} className="text-decoration-none p-2">Register</NavLink></li>
            <li><NavLink to={'login'} className="text-decoration-none p-2">Login</NavLink></li>
          </>
        )}
      </ul>
      <div className="d-flex align-items-center pb-3 pb-lg-0">
        <i className="fab fa-facebook px-3"></i>
        <i className="fab fa-youtube px-3"></i>
        <i className="fab fa-instagram px-3"></i>
      </div>

    </div>
  </nav>

  )
}
