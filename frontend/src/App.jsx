import React from 'react'
import { Route, Routes } from 'react-router'
import ShowBook from './pages/ShowBook.jsx'
import Home from './pages/Home.jsx'
import CreatBook from './pages/CreatBook.jsx'
import DeleteBook from './pages/DeleteBook.jsx'
import EditBook from './pages/EditBook.jsx'

const App = () => {
  return (
    <div >
      <Routes>
        <Route path="/"  element={<Home/>}></Route>
        <Route path="/books/create"  element={<CreatBook/>}></Route>
        <Route path="/books/edit/:id"  element={<EditBook/>}></Route>
        <Route path="/books/detail/:id"  element={<ShowBook/>}></Route>
        <Route path="/books/delete/:id"  element={<DeleteBook/>}></Route>
      </Routes>
    </div>
  )
}

export default App
