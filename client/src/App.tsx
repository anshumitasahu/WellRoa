import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from "./components/auth/LoginPage"
import HomePage from "./components/pages/HomePage"
import Profile from "./components/pages/Profile"
import MedicineInventory from "./components/pages/MedicineInventory"
import HealthProfile from "./components/pages/Health Profile/HealthProfile"
import TableHealthProfile from "./components/pages/Health Profile/TableHealthProfile"
import CreateHealthProfile from "./components/pages/Health Profile/CreateHealthPRofileFrom"
import CreateMedicine from "./components/pages/CreateMedicines"
import Auth from "./components/auth/Auth"

function App() {

  return (
    <div className="">
      <BrowserRouter>
        <Auth>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/me" element={<Profile />} />
            <Route path="/medicine-inventory" element={<MedicineInventory />} />
            <Route path="/healthProfile/:id" element={<HealthProfile />} />
            <Route path="/healthProfile" element={<TableHealthProfile />} />
            <Route path="/createHealthProfile" element={<CreateHealthProfile />} />
            <Route path="/createMed" element={<CreateMedicine />} />
          </Routes>
        </Auth>
      </BrowserRouter>
    </div>
  )
}

export default App
