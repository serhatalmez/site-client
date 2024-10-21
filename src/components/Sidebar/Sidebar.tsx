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
      <div className="open-sidebar" onClick={toggleSidebar}>
        <svg
          stroke="currentColor"
          fill="currentColor"
          strokeWidth="0"
          viewBox="0 0 512 512"
          height="30px"
          width="30px"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M425.9 170.4H204.3c-21 0-38.1 17.1-38.1 38.1v154.3c0 21 17.1 38 38.1 38h126.8c2.8 0 5.6 1.2 7.6 3.2l63 58.1c3.5 3.4 9.3 2 9.3-2.9v-50.6c0-6 3.8-7.9 9.8-7.9h1c21 0 42.1-16.9 42.1-38V208.5c.1-21.1-17-38.1-38-38.1z" />
          <path d="M174.4 145.9h177.4V80.6c0-18-14.6-32.6-32.6-32.6H80.6C62.6 48 48 62.6 48 80.6v165.2c0 18 14.6 32.6 32.6 32.6h61.1v-99.9c.1-18 14.7-32.6 32.7-32.6z" />
        </svg>
      </div>
      <div
        className={`overlay ${showSidebar ? "show" : ""}`}
        onClick={toggleSidebar}
      ></div>
    </div>
  );
};

export { Sidebar };
