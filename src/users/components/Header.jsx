import React, { useEffect, useState } from 'react'
import { FaAddressCard, FaBars, FaFacebook, FaInstagram, FaPowerOff, FaUser } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { Link, useNavigate } from 'react-router-dom'
import serverURL from '../../services/serverURL'

function Header() {

    const[listStatus, setListStatus]=useState(false)

    const [dp,setDp]=useState("")
    const [token,setToken]=useState("")
    const [dropdown,setDropdown]=useState(false)

    const navigate = useNavigate()

    useEffect(()=>{
        if(sessionStorage.getItem("token")){
            const userToken = sessionStorage.getItem("token")
            setToken(userToken)
            const user = JSON.parse(sessionStorage.getItem("user"))
            setDp (user.picture)
        }
    },[token])

    const menuBtnClick=()=>{
        setListStatus(!listStatus)
    }
    

    const logout = ()=>{
        sessionStorage.clear()
        setToken("")
        setDp("")
        setDropdown("")
        setListStatus("")
        navigate('/')

    }

  return (
    <>
    {/* upper part */}
    <div className='grid grid-cols-3 p-2'>
        {/* logo with title */}
        <div className="flex items-center">
            <img width={'60px'} height={'40px'} src="https://static.vecteezy.com/system/resources/previews/024/043/963/original/book-icon-clipart-transparent-background-free-png.png" alt="Logo" />
            <h1 className="text-2xl font-bold ms-1 md:hidden">
                BOOKSTORE
            </h1>
        </div>
        {/* title */}
        <div className="md:flex justify-center items-center hidden">
            <h1 style={{fontFamily: "Rubik Wet Paint"}} className="text-3xl font-bold">
                BOOK STORE
            </h1>
        </div>
        <div className="md:flex justify-end items-center hidden">
            {/* insta , fb , twitter */}
            <FaInstagram/>
            <FaFacebook className='mx-1'/>
            <FaXTwitter/>
            {/* login btn */}
            {
                !token ?
                <Link to={'/login'} className='ms-4 border rounded px-2 py-1 hover:bg-black hover:text-white flex items-center'><FaUser className='me-1'/>Login</Link>
                :
                <div className='relative inline-block text-left ms-2'>
                    <button onClick={()=>setDropdown(!dropdown)} className="w-full bg-white px-3 py-2 shadow-xs hover:bg-gray-50 " style={{borderRadius:"50%"}}>
                        <img width={'40px'} height={'40px'} style={{borderRadius:"50%"}} src={dp?dp.startsWith("https://lh3.googleusercontent.com/")?dp : `${serverURL}/uploads/${dp}`:"https://static.vecteezy.com/system/resources/previews/036/594/092/original/man-empty-avatar-photo-placeholder-for-social-networks-resumes-forums-and-dating-sites-male-and-female-no-photo-images-for-unfilled-user-profile-free-vector.jpg" }alt="Logo" />
                    </button>
                    {
                        dropdown &&
                        <div className="absolute right-0 z-10 mt-2 w-40 rounded-md bg-white shadow-lg origin-top-right ring-1 ring-black/5 focus:outlline-hidden">
                        <Link to={'/user/profile'} className='px-4 py-2 text-sm text-gray-700 flex items-center'><FaAddressCard className='me-2'/>Profile</Link>
                        <button onClick={logout} className='px-4 py-2 text-sm text-gray-700 flex items-center'><FaPowerOff className='me-2'/>Logout</button>
                        </div>}

                </div>
            }
        </div>
    </div>
    {/* lower part  */}
    <nav className="w-full p-2 bg-black text-white md:flex justify-center items-center">
        {/* menubar and login */}
        <div className="flex justify-between items-center text-2xl md:hidden">
            {/* menu bar */}
            <button onClick={menuBtnClick}> <FaBars/> </button>
            {/* login link */}
            {
                !token ?
                <Link to={'/login'} className='ms-4 border rounded px-2 py-1 hover:bg-black hover:text-white flex items-center'><FaUser className='me-1'/>Login</Link>
                :
                <div className='relative inline-block text-left ms-2'>
                    <button onClick={()=>setDropdown(!dropdown)} className="w-full bg-white px-3 py-2 shadow-xs  hover:bg-gray-50">
                        <img width={'40px'} height={'40px'} style={{borderRadius:"50%"}} src={dp?dp:"https://static.vecteezy.com/system/resources/previews/036/594/092/original/man-empty-avatar-photo-placeholder-for-social-networks-resumes-forums-and-dating-sites-male-and-female-no-photo-images-for-unfilled-user-profile-free-vector.jpg" }alt="Logo" />
                    </button>
                    {
                        dropdown &&
                        <div className="absolute right-0 z-10 mt-2 w-40 rounded-md bg-white shadow-lg origin-top-right ring-1 ring-black/5 focus:outlline-hidden">
                        <Link to={'/user/profile'} className='px-4 py-2 text-sm text-gray-700 flex items-center'><FaAddressCard className='me-2'/>Profile</Link>
                        <button onClick={logout} className='px-4 py-2 text-sm text-gray-700 flex items-center'><FaPowerOff className='me-2'/>Logout</button>
                        </div>}

                </div>
            }
        </div>
        {/* ul-links */}
        <ul className={listStatus?"flex flex-col":"md:flex justify-center items-center hidden"}>
            <li><Link to={'/'}className='md:mx-4 mt-3 md:mt-0'>HOME</Link></li>
            <li><Link to={'/books'}className='md:mx-4 my-3 md:my-0'>BOOKS</Link></li>
            <li><Link to={'/contact'}className='md:mx-4 mb-3 md:mb-0'>CONTACT</Link></li>
        </ul>

    </nav>
    </>
  )
}

export default Header