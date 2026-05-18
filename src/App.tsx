import { Routes, Route } from "react-router-dom"

import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import Products from "./pages/Products"
import DashboardLayout from "./components/layouts/DashboardLayout"



function App() {
  return (
    <Routes>

      {/* Public Route */}
      <Route path="/" element={<Login />} />

      {/* Dashboard Layout Routes */}
      <Route element={<DashboardLayout />}>

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />
        <Route
          path="/dashboard/products"
          element={<Products />}
        />

      </Route>

    </Routes>
  )
}

export default App