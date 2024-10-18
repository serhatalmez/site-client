"use client";

import {
  AdminContextProvider,
  useAdminContext,
} from "@/contexts/AdminPanelContext";


import "@/app/adminpanel/page.scss";
import Dashboard from "./components/DashBoard/dashboard";

const AdminPanelPage = () => {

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

const AdminPanelPageWrapper = () => {
  return (
    <AdminContextProvider>
      <AdminPanelPage />
    </AdminContextProvider>
  );
};

export default AdminPanelPageWrapper;
