import React from 'react'
import './App.css'
import {Routes, Route} from 'react-router'
import JoinRoom from './pages/JoinRoom'
import Room from './pages/Room'

const App = () => {
    const APPID = 37344161
    const AppSecret = "d5285faaddae90d3ea5f15c2df14b7ca"
  return <>
    <Routes>
        <Route path='/' element={<JoinRoom/>} />
        <Route path='/room/:id' element={<Room/>} />
    </Routes>
  </>
}

export default App