"use client";

import "@/app/adminpanel/page.scss";
import Dashboard from "./components/DashBoard/dashboard";
import { useAppContext } from "@/contexts/AppContext";

const AdminPanelPage = () => {
  const { isStaff } = useAppContext();
  if (!isStaff) {
    return null;
  }
  return (
    <div className="scoped-class-pages-admin-panel">
      <div className="w-100 position-relative">
        <div>
          <div className="col m-0 p-0 admin-data">
            <h4>ADMIN PANEL</h4>
          </div>

          <div className="col m-0 p-0 dashboard">
            <h4>DASHBOARD</h4>

            <Dashboard />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanelPage;
