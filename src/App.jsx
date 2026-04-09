
import './App.css'
import {  Route, Routes } from 'react-router-dom'
import { Authorized } from './components/views/Authorized'

function App() {

  return (
    <Routes>
        <Route path="/login" element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path="*" element={
          <Authorized>
            <Route path="/" />
          </Authorized>
        } />
    </Routes>
  )
}

export default App
