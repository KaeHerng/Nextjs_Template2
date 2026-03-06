'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppSelector } from '@/store/hooks';
import { Home, Box, ShoppingCart, Globe, UserPen } from 'lucide-react';

const menuItems = [
  { label: 'Dashboard', path: '/dashboard', icon: <Home size={18} /> },
  { label: 'Profile', path: '/myprofile', icon: <UserPen size={18} /> },
  { label: 'Components', path: '/componentlist', icon: <ShoppingCart size={18} /> },
  { label: 'Countries', path: '/countries', icon: <Globe size={18} /> },
  { label: 'Leetcode', path: '/leetcode', icon: <UserPen size={18} /> },
];

export default function Sidebar({ mobileOpen = false, onClose, onCollapseChange }) {
  const user = useAppSelector((s) => s.auth.user);
  const pathname = usePathname();

  const [collapsed, setCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // 监听屏幕大小
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) setCollapsed(false);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 折叠切换
  const toggleCollapse = () => {
    setCollapsed(!collapsed);
    if (!isMobile && onCollapseChange) {
      onCollapseChange(!collapsed);
    }
  };

  const handleLinkClick = () => {
    if (isMobile && onClose) onClose();
  };

  return (
    <>
      {/* 移动端遮罩 */}
      {isMobile && mobileOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
     <aside
       className={`
         fixed top-0 left-0 h-full bg-gradient-to-b from-gray-900 to-gray-800 text-white shadow-xl z-40
         transform transition-all duration-300 ease-in-out
         ${isMobile ? (mobileOpen ? 'translate-x-0' : '-translate-x-full') : 'translate-x-0'}
         ${collapsed ? 'w-20' : 'w-60'}
         flex flex-col
       `}
     >
       {/* 顶部标题 + 折叠按钮 */}
       <div className="flex items-center justify-between p-4 border-b border-gray-700 flex-shrink-0">
         <span className={`font-bold text-lg transition-opacity duration-300 ${collapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'}`}>
           Admin Panel
         </span>
         {!isMobile && (
           <button
             onClick={toggleCollapse}
             className="text-gray-400 hover:text-white transition-transform duration-200"
           >
             {collapsed ? '▶' : '◀'}
           </button>
         )}
       </div>
     
       {/* 菜单列表: 可滚动 */}
       <div className="flex-1 overflow-y-auto mt-4">
         <ul className="flex flex-col">
           {menuItems.map((item) => {
             const isActive = pathname === item.path;
             return (
               <li key={item.path}>
                 <Link
                   href={item.path}
                   onClick={handleLinkClick}
                   className={`
                     flex items-center gap-3 p-3 rounded-lg mx-2 my-1
                     transition-all duration-200
                     ${isActive
                       ? 'bg-gradient-to-r from-blue-500 to-purple-500 font-semibold shadow-md'
                       : 'hover:bg-gray-700'}
                   `}
                 >
                   <span
                     className={`flex-shrink-0 transition-transform duration-200 ${collapsed ? 'scale-125 mx-auto' : ''}`}
                   >
                     {item.icon}
                   </span>
                   <span
                     className={`text-sm transition-opacity duration-200 ${collapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'}`}
                   >
                     {item.label}
                   </span>
                 </Link>
               </li>
             );
           })}
         </ul>
       </div>
       
       {/* 底部用户信息 */}
       <div className="mt-auto p-4 border-t border-gray-700 flex items-center gap-2 flex-shrink-0">
         <img
           src={user?.image || '/default-avatar.png'}
           alt="User"
           className={`w-8 h-8 rounded-full transition-all duration-200 ${collapsed ? 'mx-auto' : ''}`}
         />
         <span className={`text-sm transition-opacity duration-200 ${collapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'}`}>
           {user?.username || 'Guest'}
         </span>
       </div>
     </aside>
    </>
  );
}
