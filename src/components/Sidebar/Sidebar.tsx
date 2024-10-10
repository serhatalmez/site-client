"use client";

import React from "react";

import { LogoArea } from "@/components/Sidebar/LogoArea";
import { Chat } from "@/components/Sidebar/Chat";
import "@/components/Sidebar/Sidebar.scss";

import { useAppContext } from "@/contexts/AppContext/AppContext";
import { ChatContextProvider } from "@/contexts/ChatContext/ChatContext";
import { RainContextProvider } from "@/contexts/RainContext/RainContext";

const Sidebar: React.FC = () => {
  const { showSidebar, setShowSidebar } = useAppContext();

  const toggleSidebar = () => {
    setShowSidebar(!showSidebar);
  };

  return (
    <div className={`sidebar ${showSidebar ? "show" : ""}`}>
      <div className="wrap">
        <div className="header-area">
          <LogoArea />
        </div>
        <ChatContextProvider>
          <RainContextProvider>
            <Chat />
          </RainContextProvider>
        </ChatContextProvider>
      </div>
      <div className="open-sidebar" onClick={toggleSidebar}></div>
      <div
        className={`overlay ${showSidebar ? "show" : ""}`}
        onClick={toggleSidebar}
      ></div>
    </div>
  );
};

export { Sidebar };
