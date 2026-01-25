import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { Link } from 'react-router-dom'

function PayementSuccess() {
  return (
    <>
    <Header/>
        <div className='min-h-screen flex justify-center items-center md:px-20 py-5'>
            <div className='md:grid grid-cols-2 gap-20 items-center'>
                <div>
                    <h1 className='text-4xl text-green-700'>Congratulations</h1>
                    <h2>Thankyou for purchasing with bookstore... Hope you have a good time with us...</h2>
                    <Link to={'/books'} className='flex justify-center items-center bg-green-900 p-2 w-50 mt-5 text-white'>Explore More Books</Link>
                </div>
                <div>
                    <img width={'90%'} src="https://i.pinimg.com/originals/32/b6/f2/32b6f2aeeb2d21c5a29382721cdc67f7.gif" alt="" />
                </div>
            </div>
        </div>
        <Footer/>
    </>
  )
}

export default PayementSuccess