import React from 'react'
import { Outlet } from 'react-router'
import Header from './Pages/Header'
import Footer from './Pages/Footer'
function Layout() {
  return (
    <>
    <Header/>
    <Outlet/>
    <Footer/>
    </>
  )
}

export default Layout
