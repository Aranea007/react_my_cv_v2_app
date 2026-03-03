import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Views/Home'
import MypageA from './Views/MyPageA'
import MyPageB from './Views/MyPageB'


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/MypageA' element={<MypageA/>} />
        <Route path='/MypageB' element={<MyPageB/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;