import React, { useState, useEffect, useRef } from 'react';
import { close, dash, down, down2, up, prodct, latest, best,
   game, technology, informatic, sport, setting, help, client } from '../../assets/Shareimg';
import { Link } from 'react-router-dom';

interface SideBarProps {
  user?: {
    id: number;
    name: string;
    email: string;
    role: 'Admin' | 'User';
    avatar?: string;
  } | null;
  onLogout: () => void;
}

const SideBar = () => {
  const [user_name, setUser_name] = useState("Aziz Zairi");
  const [log_state, setLog_state] = useState("log out");
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const close_sidebar = useRef<HTMLDivElement>(null);

  // Ajoutez ceci dans vos liens de navigation
const side_list = [
  { PIC: dash, NAME: "Dashboard", LINK: "dashboard", badge: null },
  { PIC: best, NAME: "Best Sale", LINK: "best sale", badge: "🔥" },
  { PIC: latest, NAME: "Latest News", LINK: "latest news", badge: "NEW" },
  { PIC: setting, NAME: "Admin Panel", LINK: "admin", badge: "👑" }, // NOUVEAU
];

  const product_categories = [
    { PIC: informatic, NAME: "Informatic", LINK: "/informatic", color: "blue" },
    { PIC: sport, NAME: "Sports", LINK: "/sports", color: "green" },
    { PIC: technology, NAME: "Technology", LINK: "/technology", color: "purple" },
    { PIC: game, NAME: "Video Games", LINK: "/games", color: "red" },
  ];

  const bottom_links = [
    { PIC: help, NAME: "Help Center", LINK: "/help" },
    { PIC: client, NAME: "Service Client", LINK: "/client" },
    { PIC: setting, NAME: "Settings", LINK: "/setting" },
  ];

  // Close sidebar
  const CloseSide = () => {
    if (close_sidebar.current) {
      close_sidebar.current.classList.remove("left-0");
    }
  };

  // Toggle products menu
  const toggleProducts = () => {
    setIsProductsOpen(!isProductsOpen);
  };

  return (
    <>
      {/* CSS Styles */}
      <style>{`
        /* Custom Scrollbar */
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(234, 88, 12, 0.6);
          border-radius: 10px;
          transition: background 0.3s;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(234, 88, 12, 0.9);
        }

        /* Sidebar Container - Position fixe avec transition */
        .side {
          position: fixed;
          inset: 0;
          z-index: 9999;
          visibility: hidden;
          opacity: 0;
          transition: visibility 0s 0.4s, opacity 0.4s ease-in-out;
        }

        .side.left-0 {
          visibility: visible;
          opacity: 1;
          transition: visibility 0s 0s, opacity 0.4s ease-in-out;
        }

        /* Sidebar Panel - FOND NOIR */
        .sidebar {
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          width: 320px;
          background: linear-gradient(180deg, #000000 0%, #0a0a0a 50%, #000000 100%);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.9), 0 0 100px rgba(234, 88, 12, 0.1);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          transform: translateX(-100%);
          transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          z-index: 10;
          border-right: 1px solid rgba(234, 88, 12, 0.2);
        }

        .side.left-0 .sidebar {
          transform: translateX(0);
        }

        /* Overlay avec effet de flou */
        .side-window {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.75);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          cursor: pointer;
          z-index: 5;
        }

        /* Flexcenter utility */
        .flexcenter {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Pulse Animation */
        @keyframes pulse-custom {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

        .animate-pulse-custom {
          animation: pulse-custom 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        /* Menu Item Hover Effects */
        .menu-item-hover {
          position: relative;
          overflow: hidden;
        }

        .menu-item-hover::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          height: 100%;
          width: 3px;
          background: linear-gradient(to bottom, #ea580c, #f97316);
          transform: scaleY(0);
          transition: transform 0.3s ease;
        }

        .menu-item-hover:hover::before {
          transform: scaleY(1);
        }

        /* Smooth Height Transition */
        .submenu-container {
          max-height: 0;
          opacity: 0;
          overflow: hidden;
          transition: max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1), 
                      opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .submenu-container.submenu-open {
          max-height: 400px;
          opacity: 1;
        }

        /* Background Pattern - Version Noire */
        .bg-pattern {
          position: relative;
          background: #988d8d;
        }

        .bg-pattern::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image: 
            radial-gradient(circle at 20% 30%, rgba(234, 88, 12, 0.08) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(249, 115, 22, 0.06) 0%, transparent 50%);
          pointer-events: none;
        }

        /* Gradient Border */
        .gradient-border::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(to right, transparent, rgba(234, 88, 12, 0.5), transparent);
        }

        /* Icon Container Hover */
        .icon-container {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          background: rgba(255, 255, 255, 0.03);
        }

        .menu-item-hover:hover .icon-container {
          background: linear-gradient(135deg, #ea580c, #f97316);
          transform: scale(1.1) rotate(5deg);
          box-shadow: 0 4px 12px rgba(234, 88, 12, 0.4);
        }

        /* Badge Animation */
        @keyframes badge-bounce {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.15);
          }
        }

        .badge-animate {
          animation: badge-bounce 2s ease-in-out infinite;
        }

        /* Séparateurs */
        .sidebar-divider {
          height: 1px;
          background: linear-gradient(to right, transparent, rgba(255, 255, 255, 0.08), transparent);
          margin: 1rem 0;
        }

        /* Section Titles */
        .section-title {
          color: rgba(255, 255, 255, 0.4);
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          padding: 0.5rem 1rem;
          margin-bottom: 0.25rem;
        }

        /* Mobile Responsive */
        @media (max-width: 640px) {
          .sidebar {
            width: 280px;
          }
        }
      `}</style>

      <div ref={close_sidebar} className='side'>
        {/*====== OVERLAY AVEC EFFET DE FLOU ======*/}
        <div 
          onClick={CloseSide} 
          className='side-window'
        ></div>

        {/* Sidebar Main - FOND NOIR */}
        <div className='sidebar bg-pattern'>
          
          {/* Content */}
          <div className='relative z-10 flex flex-col h-full'>
            
            {/*====== PROFILE SECTION ======*/}
            <div className='bg-gradient-to-r from-orange-600 to-orange-500 p-6 relative overflow-hidden gradient-border'>
              {/* Decorative Elements */}
              <div className='absolute top-0 right-0 w-40 h-40 bg-orange-400/20 rounded-full blur-3xl'></div>
              <div className='absolute bottom-0 left-0 w-32 h-32 bg-orange-600/20 rounded-full blur-2xl'></div>
              
              {/* Close Button */}
              <button 
                onClick={CloseSide} 
                className='absolute top-4 right-4 w-10 h-10 flexcenter bg-black/30 backdrop-blur-sm rounded-full hover:bg-red-500 hover:rotate-90 transition-all duration-300 group z-10 border border-white/20'
              >
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* User Profile */}
              <div className='flex flex-col items-center gap-3 mt-2'>
                <div className='relative'>
                  <div className='w-20 h-20 rounded-full bg-white p-1 shadow-2xl ring-4 ring-orange-300/50'>
                    <img 
                      src="https://static.vecteezy.com/system/resources/thumbnails/009/383/461/small/man-face-clipart-design-illustration-free-png.png" 
                      alt="user" 
                      className='w-full h-full rounded-full object-cover'
                    />
                  </div>
                  {/* Online Status */}
                  <span className='absolute bottom-0 right-0 w-5 h-5 bg-green-400 border-4 border-orange-500 rounded-full animate-pulse-custom shadow-lg shadow-green-400/50'></span>
                </div>
                
                <div className='text-center'>
                  <h3 className='text-white font-bold text-lg drop-shadow-lg'>{user_name}</h3>
                  <span className='text-orange-100 text-sm font-medium'>Premium Member ⭐</span>
                </div>

                {/* Logout Button */}
                <button className='mt-2 px-6 py-2.5 bg-black/30 backdrop-blur-sm text-white text-sm font-semibold rounded-full hover:bg-black/50 transition-all duration-300 hover:scale-105 hover:shadow-xl border border-white/20'>
                  🚪 {log_state}
                </button>
              </div>
            </div>

            {/*====== NAVIGATION LINKS ======*/}
            <div className='flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar'>
              
              {/* Main Navigation */}
              <div className='space-y-1'>
                <h4 className='section-title'>Main Menu</h4>
                {side_list.map((link, index) => (
                  <Link 
                    key={index}
                    to={`/${link.LINK}`}
                    onClick={CloseSide}
                    className='flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-gray-300 hover:bg-white/5 hover:text-white transition-all duration-300 group menu-item-hover'
                  >
                    <div className='flex items-center gap-3'>
                      <div className='w-10 h-10 flexcenter rounded-lg icon-container'>
                        <img src={link.PIC} alt={link.NAME} className='w-5 h-5' />
                      </div>
                      <span className='font-medium'>{link.NAME}</span>
                    </div>
                    {link.badge && (
                      <span className='px-2.5 py-1 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold rounded-full badge-animate shadow-lg'>
                        {link.badge}
                      </span>
                    )}
                  </Link>
                ))}
              </div>

              <div className='sidebar-divider'></div>

              {/*====== PRODUCTS DROPDOWN ======*/}
              <div className='space-y-1'>
                <h4 className='section-title'>Categories</h4>
                <button 
                  onClick={toggleProducts}
                  className='w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-gray-300 hover:bg-white/5 hover:text-white transition-all duration-300 group menu-item-hover'
                >
                  <div className='flex items-center gap-3'>
                    <div className='w-10 h-10 flexcenter rounded-lg icon-container'>
                      <img src={prodct} alt="products" className='w-5 h-5' />
                    </div>
                    <span className='font-medium'>Products</span>
                  </div>
                  <svg 
                    className={`w-5 h-5 transition-transform duration-300 ${isProductsOpen ? 'rotate-180' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Products Submenu */}
                <div className={`submenu-container ${isProductsOpen ? 'submenu-open' : ''}`}>
                  <div className='space-y-1 pl-4 pt-1'>
                    {product_categories.map((category, index) => (
                      <Link 
                        key={index}
                        to={category.LINK}
                        onClick={CloseSide}
                        className='flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-400 hover:bg-white/5 hover:text-white transition-all duration-300 group relative menu-item-hover'
                      >
                        {/* Connection Line */}
                        <span className='absolute left-0 top-1/2 w-3 h-px bg-gradient-to-r from-orange-500/30 to-transparent'></span>
                        
                        <div className='w-8 h-8 flexcenter rounded-lg group-hover:bg-orange-500/10 transition-all icon-container'>
                          <img src={category.PIC} alt={category.NAME} className='w-4 h-4' />
                        </div>
                        <span className='text-sm font-medium'>{category.NAME}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className='sidebar-divider'></div>

              {/*====== BOTTOM LINKS ======*/}
              <div className='space-y-1'>
                <h4 className='section-title'>Support</h4>
                {bottom_links.map((link, index) => (
                  <Link 
                    key={index}
                    to={link.LINK}
                    onClick={CloseSide}
                    className='flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:bg-white/5 hover:text-white transition-all duration-300 group menu-item-hover'
                  >
                    <div className='w-10 h-10 flexcenter rounded-lg icon-container'>
                      <img src={link.PIC} alt={link.NAME} className='w-5 h-5' />
                    </div>
                    <span className='font-medium'>{link.NAME}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/*====== FOOTER ======*/}
            <div className='p-4 bg-black/50 backdrop-blur-sm border-t border-white/10'>
              <div className='flex items-center justify-between text-xs'>
                <span className='text-gray-500'>© 2026 Ridex</span>
                <span className='flex items-center gap-2 text-green-400 font-medium'>
                  <span className='w-2 h-2 bg-green-400 rounded-full animate-pulse-custom shadow-lg shadow-green-400/50'></span>
                  Online
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SideBar;