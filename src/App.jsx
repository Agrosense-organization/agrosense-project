import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import Weather from "./pages/Weather";
import SensorData from "./pages/SensorData";
import Recommendations from "./pages/Recommendations";
import Alerts from "./pages/Alerts";
import Profile from "./pages/Profile";
import AdminPanel from "./pages/AdminPanel";
import Layout from "./components/Layout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
    <Route
      path="/dashboard"
      element={
      <Layout>
      <Dashboard />
     </Layout>
  }
/>

   <Route
    path="/weather"
    element={
    <Layout>
      <Weather />
     </Layout>
  }
/>

  <Route
  path="/sensor-data"
  element={
    <Layout>
      <SensorData />
    </Layout>
  }
/>

<Route
  path="/recommendations"
  element={
    <Layout>
      <Recommendations />
    </Layout>
  }
/>

<Route
  path="/alerts"
  element={
    <Layout>
      <Alerts />
    </Layout>
  }
/>

<Route
  path="/profile"
  element={
    <Layout>
      <Profile />
    </Layout>
  }
/>

<Route
  path="/admin"
  element={
    <Layout>
      <AdminPanel />
    </Layout>
  }
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;