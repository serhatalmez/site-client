"use client";

import "@/app/admin-panel/page.scss";
import Dashboard from "./components/Dashboard/Dashboard";
import { useAppContext } from "@/contexts/AppContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const AdminPanelPage = () => {
  const { me, isStaff } = useAppContext();

  const router = useRouter();

  useEffect(() => {
    if (me && !isStaff) {
      router.push("/");
    }
  }, [isStaff, me, router]);

  if (!isStaff) {
    return null;
  }

  return (
    <div className="scoped-class-pages-admin-panel">
      <div className="w-100 position-relative">
        <div>
          <div className="col m-0 p-0 admin-data"></div>

          <div className="col m-0 p-0 dashboard">
            <Dashboard />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanelPage;
