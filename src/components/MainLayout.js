// components/MainLayout.js
"use client";

import { useState } from "react";
import TopNav from "./TopNav";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

export default function MainLayout({ children }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen">
      {/* Sidebar */}
      <Sidebar
        onCollapseChange={(collapsed) => setSidebarCollapsed(collapsed)}
      />

      {/* Main content */}
      <div
        className={`
          flex-1 flex flex-col min-h-screen transition-all duration-300
           ml-0 ${sidebarCollapsed ? 'md:ml-20' : 'md:ml-60'}
        `}>
        {/* TopNav fixed */}
        <div className={`fixed top-0 left-0 right-0 z-20 transition-all duration-300 
            ml-0 ${sidebarCollapsed ? 'md:ml-20' : 'md:ml-60'}`}>
          <TopNav />
        </div>

        {/* Main scrollable content */}
        <main className="flex-1 mt-16 p-6 bg-gray-50 overflow-auto">
          {children}
          <Footer />
        </main>
      </div>
    </div>
  );
}
