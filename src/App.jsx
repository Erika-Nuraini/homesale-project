// import { useState } from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import LoginPage from './Pages/LoginPage/LoginPage'
import HomePage from './Pages/HomePage';
import InputData from './Components/inputData/InputData';
import DataTabel from './Components/outputData/DataTabel';
import DetailRumah from './Components/detailRumah/DetailRumah';
import './index.css'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <Router>
      <Routes>
        <Route path="/" element={<InputData />} />  
        <Route path="/login" element={<LoginPage />} />
        <Route path='/input-data' element={<InputData/>} />
        <Route path='/data-tabel' element={<DataTabel/>} />
        <Route path='/detail/:index' element={<DetailRumah/>} />
        </Routes>
    </Router>
  )
}

export default App
