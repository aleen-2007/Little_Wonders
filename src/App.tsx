import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import SideBar from "./components/SideBar";
import AddProductPage from "./containers/Add_product_page";
import AdminDashboard from "./containers/Admin_dashboard";
import SellerDashboard from "./containers/Seller_dashboard";
import NotFound from "./containers/NotFound";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleCloseSidebar = () => {
    setIsSidebarOpen(false);
  };

  const handleToggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-secondary text-darkText font-body">
      <Header onMenuClick={handleToggleSidebar} isMenuOpen={isSidebarOpen} />
      <SideBar isOpen={isSidebarOpen} onClose={handleCloseSidebar} />

      <div className="w-full min-w-0 md:pl-64">
        <Routes>
          <Route path="/" element={<Navigate to="/add-product" replace />} />
          <Route path="/add-product" element={<AddProductPage />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/overview" element={<SellerDashboard />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;