import commonAPI from "./commonAPI"
import serverURL from "./serverURL"

// register api : called by auth component when register button is clicked
export const registerAPI = async(userDetails)=>{
    return await commonAPI("POST",`${serverURL}/register`,userDetails)
}

// login api : called by auth component when login button is clicked
export const loginAPI = async(userDetails)=>{
    return await commonAPI("POST",`${serverURL}/login`,userDetails)
}

// google/sign-in googlr login api : called by auth component when login using googlr button is clicked
export const googleLoginAPI = async(userDetails)=>{
    return await commonAPI("POST",`${serverURL}/google/sign-in`,userDetails)
}

// /user/book/add - add book api : called by sell book component whn book btn clicked
export const addBookAPI = async(reqBody,reqHeader)=>{
    return await commonAPI("POST",`${serverURL}/user/book/add`,reqBody,reqHeader)
}

// /books/home homepage books api :called by home component when page loads
export const getHomePageBooksAPI = async()=>{
    return await commonAPI("GET",`${serverURL}/books/home`,{})  
}

// /books/all : bookpage api : called by books component when page loads - authorized user
export const getAllbooksPageAPI = async(reqHeader,searchKey)=>{
    return await commonAPI("GET",`${serverURL}/books/all?search=${searchKey}`,{},reqHeader)  
}

// /user-books/all  : called by books status when page loads - authorized user
export const getAllUserbooksAPI = async(reqHeader)=>{
    return await commonAPI("GET",`${serverURL}/user-books/all`,{},reqHeader)  
}

// user-books/all : called by book purchase when page load - authorised user
export const getUserBroughtBooksAPI = async (reqHeader)=>{
    return await commonAPI("GET",`${serverURL}/user-purchase/book`,{},reqHeader)
}

// /books/:id/view  : called by books status when page loads - authorized user
export const viewBookAPI = async(reqHeader,id)=>{
    return await commonAPI("GET",`${serverURL}/books/${id}/view`,{},reqHeader)  
}

// user/:id/edit : put request by edit when update btn clicked
export const editUserAPI = async(id,reqBody,reqHeader)=>{
    return await commonAPI("PUT",`${serverURL}/user/${id}/edit`,reqBody,reqHeader)  
}

// /admin-books/all : admin bookpage api : called by adminResources when page loads - authorized user
export const getAllAdminBooksAPI = async(reqHeader)=>{
    return await commonAPI("GET",`${serverURL}/admin-books/all`,{},reqHeader)  
}

// /users/all : GET request by admin resource component whn tab 2 is ...........
export const getAllUserAPI = async(reqHeader)=>{
    return await commonAPI("GET",`${serverURL}/users/all`,{},reqHeader)  
}

// /books/69430e24a099437713eecdec/update : PUT request  by admincolllection when aprove button is clicked 
export const updateBookStatusAPI = async(id,reqHeader)=>{
    return await commonAPI("PUT",`${serverURL}/books/${id}/update`,{},reqHeader)  
}

// /books/:id : DELETE  request by bookstats component when dlelete btn clickd
export const removeBookAPI = async(id,reqHeader)=>{
    return await commonAPI("DELETE",`${serverURL}/books/${id}`,{},reqHeader)  
}

// /books/:id/buy : put request by view component when buy button clicked
export const purchaseBookAPI = async(id,reqHeader)=>{
    return await commonAPI("PUT",`${serverURL}/books/${id}/buy`,{},reqHeader)  
}