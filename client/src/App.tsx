import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from "./components/auth/LoginPage"
import HomePage from "./components/pages/HomePage"
import Profile from "./components/pages/Profile"
import MedicineInventory from "./components/pages/MediceneInventory"

function App() {

  return (
    <div className="">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/me" element={<Profile />} />
          <Route path="/Medicine-inventory" element={<MedicineInventory />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
