import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from "./components/auth/LoginPage"
import HomePage from "./components/pages/HomePage"
import Profile from "./components/pages/User/Profile"
import MedicineInventory from "./components/pages/MedicineInventory"
import HealthProfile from "./components/pages/Health Profile/HealthProfile"
import TableHealthProfile from "./components/pages/Health Profile/TableHealthProfile"
import CreateHealthProfile from "./components/pages/Health Profile/CreateHealthPRofileFrom"
import CreateMedicine from "./components/pages/CreateMedicines"
import Auth from "./components/auth/Auth"
import Register from "./components/auth/Register"
import CreateUserProfile from "./components/pages/User/CreateUserProfile"
import VaccinesTable from "./components/pages/VaccinesTable"

function App() {

  return (
    <div className="">
      <BrowserRouter>
        <Auth>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/me" element={<Profile />} />
            <Route path="/medicine-inventory" element={<MedicineInventory />} />
            <Route path="/healthProfile/:id" element={<HealthProfile />} />
            <Route path="/healthProfile" element={<TableHealthProfile />} />
            <Route path="/createHealthProfile" element={<CreateHealthProfile />} />
            <Route path="/createMed" element={<CreateMedicine />} />
            <Route path="/" element={<Register />} />
            <Route path="/createProfile" element={<CreateUserProfile />} />
            <Route path="/vaccine" element={<VaccinesTable />} />
          </Routes>
        </Auth>
      </BrowserRouter>
    </div>
  )
}

export default App
