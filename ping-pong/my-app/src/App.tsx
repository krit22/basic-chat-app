
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import './App.css'
import { Home } from './pages/Home';
import { Room } from './pages/Room';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/room" element={<Room />}></Route>
      </Routes>
    </BrowserRouter>
  )


}

export default App
