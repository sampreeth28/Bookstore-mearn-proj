import React from 'react'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from 'react-icons/fa'

function Footer() {
  return (
    <div>
      <footer className="bg-[#0f1a27] text-white px-6 py-10 md:px-16">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 ">

        {/* ABOUT US */}
        <div>
          <h3 className="text-lg font-semibold mb-3">ABOUT US</h3>
          <p className="text-sm leading-6 text-gray-300">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cupiditate
            laborum veniam deserunt quisquam eius ad hic maxime dicta ipsum nemo
            itaque necessitatibus quas nobis, illum voluptate, pariatur recusandae alias harum!
          </p>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h3 className="text-lg font-semibold mb-3">NEWSLETTER</h3>
          <p className="text-sm text-gray-300 mb-3">
            Stay updated with our latest trends
          </p>

          <div className="flex items-center bg-white rounded-md overflow-hidden">
            <input
              type="email"
              placeholder="Email ID"
              className="text-black flex-1 px-3 py-2 text-sm focus:outline-none"
            />
            <button className="bg-yellow-400 px-4 py-2 text-black font-bold">
              →
            </button>
          </div>
        </div>

        {/* FOLLOW US */}
        <div>
          <h3 className="text-lg font-semibold mb-3">FOLLOW US</h3>
          <p className="text-sm text-gray-300 mb-3">Let us be social</p>

          <div className="flex gap-4 text-xl">
            <FaInstagram className="cursor-pointer hover:text-yellow-400" />
            <FaTwitter className="cursor-pointer hover:text-yellow-400" />
            <FaFacebookF className="cursor-pointer hover:text-yellow-400" />
            <FaLinkedinIn className="cursor-pointer hover:text-yellow-400" />
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
        Copyright © 2023 All rights reserved | 
        <span className="px-1"> This website is made with </span> 
        <span className="text-yellow-400">💛</span> by <span className="text-white">Amiya kiran</span>
      </div>

    </footer>
    </div>
  )
}

export default Footer