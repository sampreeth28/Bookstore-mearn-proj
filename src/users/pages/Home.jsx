import React, { useContext, useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FaSearch } from 'react-icons/fa'
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { getHomePageBooksAPI } from '../../services/allAPI';
import { searchContext } from '../../contextAPI/ShareContext';

function Home() {
  const navigate = useNavigate()
  // const [searchKey,setSearchKey] = useState("")
  const {searchKey,setSearchKey} = useContext(searchContext)
  const [homeBooks,setHomeBooks] = useState([])
  console.log(homeBooks);

  useEffect(()=>{
    getHomeBooks()
  },[])

  const getHomeBooks = async ()=>{
    const result = await getHomePageBooksAPI()
    console.log(result);
    if(result.status==200){
      setHomeBooks(result.data)
    }else{
      console.log(result);
      
    }
    
  }
  

  const handleSearch = ()=>{
    if(!searchKey){
      toast.warning("please provide a book title here...")
    }else if(!sessionStorage.getItem("token")){
      toast.warning("please login to search book...")
      setTimeout(()=>{
        navigate('/login')
      },2500);
    }else if(sessionStorage.getItem("token")&& searchKey){
      navigate('/books')
    }else{
      toast.error("something went wrong")

    }
  }

  

  return (
    <>
    <Header/>
    <div>
        {/* landing part -search*/}
        <div style={{height:'610px'}} className='flex justify-center items-center flex-col bg-[url(public/collection-old-textbooks-shelf-generated-by-ai.jpg)] bg-cover bg-center text-white'>
        <div style={{height:'610px',backgroundColor:'rgba(0,0,0,0.4)'}} className='w-full flex justify-center items-center flex-col'>
        <h1 style={{fontFamily: "Allison",fontSize:"120px"}} className="text-5xl font-bold mb-2 text-center">Wonderfull Gifts</h1>
        <p style={{fontFamily: "Inter",fontSize:"15px"}}>Gift your family and friends a book</p>
        {/* search */}
        <div className="mt-9 flex items-center">
            <input onChange={e=>setSearchKey(e.target.value)} type="text" className='bg-white rounded-3xl text-black w-100 placeholder-gray-500 p-3' placeholder='Search books here...'/>
            <button onClick={handleSearch} className='text-gray-500' style={{marginLeft:'-40px'}}> <FaSearch/></button>
        </div>
        </div>
        </div>
        {/* new arrival */}
        <section className='md:px-40 p-5 my-5 flex flex-col justify-center items-center'>
            <h1 className="text-3xl font-bold">NEW ARRIVALS</h1>
            <h2 className="text-2xl font-bold">Explore Our Latest Collections</h2>
            {/* books row and cols */}
            <div className="md:grid grid-cols-4 w-full mt-10">
              {/* duplicate */}
              {
                homeBooks?.length>0?
                homeBooks?.map(book=>(
                  <div key={book?._id} className="shadow rounded p-3 mx-4">
                <img width={'250px'} height={'300px'} src={book?.imageURL} alt="" />
                <div className="flex justify-center items-center flex-col mt-4">
                  <h3 className="text-blue-600 font-bold">{book?.author}</h3>
                  <h4 className="text-grey">{book?.title}</h4>
                  <h4>${book?.discountPrice}</h4>
                </div>
              </div>
                ))
                :
                <p className='font-bold'>Loading</p>
              }
              
            </div>
            
        </section>
        {/* author */}
        <section className='md:px-40 p-5 my-5 md:grid grid-cols-2 items-center gap-10'>
          {/* author content */}
          <div className="text-center">
            <h1 className="text-2xl font-bold">FEATURED AUTHORS</h1>
            <h2 className="text-2xl font-bold">Captivates With Every Word</h2>
            <p className="text-justify mt-5">
              Our Featured Authors represent a blend of legendary storytellers and powerful new voices who continue to shape the world of literature. Through their creative brilliance, they bring characters to life, explore diverse cultures, and open doors to new worlds that spark imagination. Each author showcased here has made a significant impact through their writing—whether through bestselling novels, influential non-fiction, or timeless classics that continue to resonate with readers of all ages.
            </p>
            <p className="text-justify mt-5">
              This section is dedicated to celebrating their contributions and providing readers with an opportunity to discover the minds behind the stories they love. From inspiring journeys and emotional narratives to gripping adventures and thought-provoking topics, their works offer something truly special for every kind of reader. Explore their titles, learn about their journeys, and dive into the books that have earned them a place among our most treasured authors.
            </p>
          </div>
          {/* author image */}
          <div className="flex justify-center items-center">
            <img src="https://img.rasset.ie/001ca673-1600.jpg" alt="" />
          </div>
        </section>
        {/* testimony */}
        <section className='md:px-40 p-5 my-5 flex flex-col md:grid-cols-2 items-center gap-10'>
          <div className="text-center">
            <h1 className="text-2xl font-bold">TESTIMONIALS</h1>
            <h2 className="text-2xl font-bold">See what others are saying</h2>
            <div className="my-10 flex justify-center items-center flex-col">
              {/* author images */}
              <img width={'200px'} height={'200px'} style={{borderRadius:"50%"}} src="http://www.venmond.com/demo/vendroid/img/avatar/big.jpg" alt="" />
              {/* feedback */}
              <p className="mt-5">Zara Alexander</p>
              <p className="text-jutify mt-4">“The quality of the books is very good. I really liked the recommendations section—it helped me pick my next read.”</p>
            </div>
          </div>
        </section>
        <ToastContainer
        position="top-center"
        autoClose={3000}
        theme="light"
      />
    </div>
    <Footer/>
    </>
  )
}

export default Home