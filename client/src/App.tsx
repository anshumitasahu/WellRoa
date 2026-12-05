import { BrowserRouter, Route, Routes } from "react-router-dom"
import Login from "./components/auth/LoginPage"
import HomePage from "./components/pages/HomePage"

function App() {

  return (
    <div className="">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
