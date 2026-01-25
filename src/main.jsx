import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import ShareContext from './contextAPI/ShareContext.jsx'
import AuthContext from './contextAPI/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <GoogleOAuthProvider clientId='544371767006-ubdj200ljl94r8cjol4s0d3k89rf5bvn.apps.googleusercontent.com'> 
      <ShareContext> 
        <AuthContext>
          <App /> 
        </AuthContext>
      </ShareContext> 
    </GoogleOAuthProvider>
    </BrowserRouter>
   
  </StrictMode>,
)
