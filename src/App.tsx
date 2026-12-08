import { useState } from "react";
import Header from "./components/Header";
import SideBar from "./components/SideBar";
import AddProductPage from "./containers/Add_product_page";
import AdminDashboard from "./containers/Admin_dashboard";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NotFound from "./containers/NotFound";

function App() {
  const [activeTab, setActiveTab] = useState("Add Handcrafted Creation");

  return (
    <div className="min-h-screen bg-secondary text-darkText font-body">
      <Header />
      <SideBar activeTab={activeTab} onSelectTab={setActiveTab} />
      {/* <AddProductPage /> */}
      <Routes>
        <Route path="/add-product" element={<AddProductPage />}/>
       <Route path="/admin-dashboard" element={<AdminDashboard/>}/>
       <Route path="*" element={<NotFound/>}/>
      </Routes> 
    </div>


  )}

export default App;