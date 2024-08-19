"use client";

import React from "react";

import { LogoArea } from "@/components/Sidebar/LogoArea";
import { Chat } from "@/components/Sidebar/Chat";

import "@/components/Sidebar/Sidebar.scss";

const Sidebar: React.FC = () => {
  //   const dispatch = useDispatch();
  //   const showSidebar = useSelector((state: RootState) => state.chat.showSidebar);

  const [showSidebar, setShowSidebar] = React.useState(false);

  const handleSidebarToggle = () => {
    setShowSidebar(!showSidebar);
  };

  return (
    <div className={`sidebar ${showSidebar ? "show" : ""}`}>
      <div className="wrap">
        <div className="header-area">
          <LogoArea />
        </div>
        <Chat />
      </div>
      <div className="open-sidebar" onClick={handleSidebarToggle}></div>
      <div
        className={`overlay ${showSidebar ? "show" : ""}`}
        onClick={handleSidebarToggle}
      ></div>
    </div>
  );
};

export default Sidebar;
