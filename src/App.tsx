import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './pages/Layout'
import Home from './pages/Home'
import Info from './pages/Info'

const App = () => {
  return (
    <BrowserRouter>
     <Routes>
       <Route path='/' element={<Layout/>}>
             <Route index element={<Home/>}/>
             <Route path='/info/:id' element={<Info/>}/>
       </Route>
     </Routes>
    </BrowserRouter>
  )
}

export default App