import React from 'react'
import { Link, Outlet } from 'react-router-dom'


const Dashboard = () => {
  return (
    <>
    <h1>Dashboard</h1>
    <Link to='user'>User</Link>
    <Link to='profile'>Profile</Link>
    <Outlet/>
    </>
  )
}

export default Dashboard;