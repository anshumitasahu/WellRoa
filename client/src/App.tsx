import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from "./components/auth/LoginPage"
import HomePage from "./components/pages/HomePage"
import Profile from "./components/pages/Profile"
import MedicineInventory from "./components/pages/MedicineInventory"
import HealthProfile from "./components/pages/HealthProfile"
import TableHealthProfile from "./components/pages/TableHealthProfile"

function App() {

  return (
    <div className="">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/me" element={<Profile />} />
          <Route path="/medicine-inventory" element={<MedicineInventory />} />
          <Route path="/healthProfile/:id" element={<HealthProfile />} />
          <Route path="/healthProfile" element={<TableHealthProfile />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
