import { useContext, useState } from 'react'
import{
  createBrowserRouter,
  RouterProvider,
  Route,
  Outlet,
  Navigate
} from 'react-router-dom'
import './App.css'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import NavBar from './components/Navbar/NavBar'
import LeftBar from './components/LeftBar/LeftBar'
import RightBar from './components/RightBar/RightBar'
import Home from './pages/Home/Home'
import Profile from './pages/Profile/Profile'
import { AuthContext } from './context/authContext'
import { PostContextProvider } from './context/PostContext'
import UserList from './pages/Admin/UserList/UserList'
import AdminLogin from './pages/Admin/AdminLogin/AdminLogin'
import Update from './pages/Update/Update'



function App() {
  
  let {currentUser}=useContext(AuthContext)

  const Layout=()=>{
    return(
    <>
     <NavBar/>
     <div style={{display:'flex'}}>
      <LeftBar/>
      <div style={{flex:5}}>
      <Outlet/>
      </div>
      <RightBar/>
     </div>
    </>
    )
  }

  const ProtectedRoute=({children})=>{
    if(!currentUser) {
      return <Navigate to='/login' />
    }

    return children
  }
  const router=createBrowserRouter([
    {
      path:'/',
      element:<ProtectedRoute><Layout/></ProtectedRoute>,
      children:[
        {
          path:'/',
          element:<Home/>
        },
        {
          path:'/profile/:id',
          element:<Profile/>
        }
      ]
    },
    {
      path:'/adminLogin',
      element:<AdminLogin/>
    }, {
      path:'/adminPanel',
      element:<UserList/>
    },
    {
      path:'/login',
      element:<Login/>
    },
    {
      path:'/register',
      element:<Register/>
    }
  ])

  return (
    <>
    <PostContextProvider>
    <RouterProvider router={router} />
    </PostContextProvider>
    </>
  )
}

export default App
