import "./index.css"
import './App.css'
import Header from "./Pages/Header"
import { createBrowserRouter, createRoutesFromElements, RouterProvider,Route } from "react-router"
import Layout from "./layout"
import Home from "./Pages/Home"
import Booking from "./Pages/Booking"
import About from "./Pages/About"
import ContactUs from "./Pages/ContactUs"
import SearchCar from "./Pages/SearchCar"
import AdminLogin from "./admin/AdminLogin"
import AdminDashboard from "./admin/AdminDashboard"
import Login from "./Pages/Login"
import Register from "./Pages/Register"
import Cars from "./admin/Cars"
import Bookings from "./admin/Bookings"
import Users from "./admin/Users"
import MyBookings from "./Pages/MyBookings"
import ProtectedRoutes from "../Context/ProtectedRoutes"
import CarDetails from "./Pages/CarDetails"
import ViewAllCars from "./admin/ViewAllCars"


const router=createBrowserRouter(
  createRoutesFromElements(
    <>
    <Route path="/admin/cars" element={<Cars/>}/>
     <Route path="/admin/bookings" element={<Bookings/>}/>
      <Route path="/admin/users" element={<Users/>}/>
      <Route path="/admin/viewcar" element={<ViewAllCars/>}/>

    <Route path="/login" element={<Login/>}/>
    <Route path="/register" element={<Register/>}/>

    <Route path="/cardetails/:slug" element={<CarDetails/>}/>
    <Route path="/searchcar" element={<SearchCar/>}/>
    <Route path="/admin" element={<AdminLogin/>}/>
    <Route path="/admindashboard" element={<AdminDashboard/>}/>

    <Route path="/" element={<Layout/>}>
     <Route index element={<Home/>}/>
    <Route path="/home" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
       <Route path="/contactUs" element={<ContactUs/>}/>
    </Route>

    <Route element={<ProtectedRoutes/>}>
    <Route element={<Layout/>}>
      <Route path="/booking" element={<Booking/>}/>
       <Route path="/bookings" element={<MyBookings/>}/>
       </Route>
    </Route>
    </>
  )
)
function App() {
 
  return (
    <>
     <RouterProvider router={router}/>
    </>
  )
}

export default App
