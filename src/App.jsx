import React from "react"
import Login from "./Components/Login"
import { Authprovider } from "./context/Authcontext"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import ProtectedRoutes from "./Components/ProtectedRoutes"
import DashboardLayout from "./pages/dashboard/DashboardLayout"
import List from "./Components/List"

function App() {


  return (
    <>
      <BrowserRouter>
        <Authprovider>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route element={<ProtectedRoutes />}>
              <Route path="/dashboard" element={<DashboardLayout />} >
                <Route path="list" element={<List />} />
              </Route>

            </Route>
          </Routes>
        </Authprovider>
      </BrowserRouter>

    </>
  )
}

export default App
