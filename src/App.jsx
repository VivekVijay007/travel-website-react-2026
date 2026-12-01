 import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home'
import Desination from './Pages/Desination'
import MyBooking from './Pages/MyBooking'
import Pnf from './Pages/Pnf'
import Header from './Components/Header'
import Footer from './Components/Footer'
import AboutUs from './Pages/AboutUs'
import Payment from './Pages/Payment'
import ContactUs from './Pages/ContactUs'
import BookingDeatails from './Pages/BookingDeatails'


function App() {
   //Componets : Header,footer
   //pages;home,destination,myBooing,pagenotfound,

  return (
    <>
      <Header/>
      <Routes>
       <Route path='/' element={<Home/>}/>
       <Route path='/Destination' element={<Desination/>}/>
       <Route path='/my-booking' element={<MyBooking/>}/>
       <Route path='/*' element={<Pnf/>}/>
       <Route path='/about' element={<AboutUs/>}/>
       <Route path='/payment' element={<Payment/>}/>
        <Route path='/contact' element={<ContactUs/>}/>
         <Route path='/bookingDeatils' element={<BookingDeatails/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
