import react from 'react';
import { useState } from 'react'

import './App.css'
import Login from './components/Login'
import { Route, Routes } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import User from './components/User';
import Profile from './components/Profile';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
     <Routes>
      <Route path='/' element={<Login/>} />
      <Route path='/Dashboard' element ={<Dashboard/>}>
        <Route index element={<User/>}/>
        <Route path='user' element={<User/>}/>
        <Route path='profile' element={<Profile/>}/>
      </Route>
      </Routes>  
    </>
  )
}

export default App
