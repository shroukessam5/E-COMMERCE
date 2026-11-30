/* eslint-disable no-unused-vars */
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from "./components/Home/Home"
import Layout from "./components/Layout/Layout"
import Notfound from "./components/Notfound/Notfound"
import Login from "./components/Login/Login"
import Register from "./components/Register/Register"
import Brands from "./components/Brands/Brands"
import Carts from "./components/Carts/Carts"
import Products from "./components/Products/Products"
import UserContextProvider from "./context/UserContextProvider"
import ProtectedRoutes from "./components/ProtectedRoutes/ProtectedRoutes"
import ProductDetails from "./components/ProductDetails/ProductDetails"
import CartContextProvider from "./context/cartContext"
import Checkout from "./components/Checkout/Checkout"
import { Toaster } from "react-hot-toast"
import Allorders from "./components/Allorders/Allorders"
function App() {
  let routers=createBrowserRouter([
    {path:'',element:<Layout/>,children:[
      {index:true,element:<ProtectedRoutes><Products/></ProtectedRoutes>},
      {path:'login',element:<Login/>},
      {path:'register',element:<Register/>},
      {path:'brands',element:<ProtectedRoutes><Brands/></ProtectedRoutes>},
      {path:'carts',element:<ProtectedRoutes><Carts/></ProtectedRoutes>},
      {path:'productDetails/:id',element:<ProtectedRoutes><ProductDetails/></ProtectedRoutes>},
      {path:'checkout/:cartId',element:<ProtectedRoutes><Checkout/></ProtectedRoutes>},
      {path:'allorders',element:<ProtectedRoutes><Allorders/></ProtectedRoutes>},
      {path:'*',element:<Notfound/>}

    ]}
  ])
  console.log(routers)

  return (
    <>
        <CartContextProvider>
        <UserContextProvider>
            <RouterProvider router={routers} />
            <Toaster/>
        </UserContextProvider>
        
      </CartContextProvider>
    </>
)
}

export default App
