import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { Link } from 'react-router-dom'

function PaymentError() {
  return (
    <>
    <Header/>
        <div className='min-h-screen flex justify-center items-center md:px-20 py-5'>
            <div className='md:grid grid-cols-2 gap-20 items-center'>
                <div>
                    <h1 className='text-4xl text-red-700'>Oops!!!</h1>
                    <h2>Payement Failed... Try Again...</h2>
                    <Link to={'/books'} className='flex justify-center items-center bg-red-900 p-2 w-50 mt-5 text-white'>Explore More Books</Link>
                </div>
                <div>
                    <img width={'90%'} src="https://i0.wp.com/nrifuture.com/wp-content/uploads/2022/05/comp_3.gif?fit=800%2C600&ssl=1" alt="" />
                </div>
            </div>
        </div>
        <Footer/>
        </>
  )
}

export default PaymentError