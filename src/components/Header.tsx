import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { heart, shop, down } from '../assets/Shareimg';
import { Search_bar, Phone_srch } from './children/Search_bar';

const Header = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, isAuthenticated, isAdmin, logout } = useAuth();
    const [pub_val, setPub_val] = useState("Welcome to Ridex - Your Shopping Destination !");
    const [shop_num, setShop_num] = useState(0);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [showProductsMenu, setShowProductsMenu] = useState(false);
    const phone_search_ref = useRef<HTMLDivElement>(null);
    const userMenuRef = useRef<HTMLDivElement>(null);
    const productsMenuRef = useRef<HTMLDivElement>(null);

    // ✅ Fonction pour scroller vers la section discount
    const scrollToDiscount = (e: React.MouseEvent) => {
        e.preventDefault();
        
        if (location.pathname !== '/home') {
            navigate('/home');
            setTimeout(() => {
                const discountSection = document.getElementById('our-discount-section');
                if (discountSection) {
                    const headerHeight = 100;
                    const elementPosition = discountSection.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }, 500);
        } else {
            const discountSection = document.getElementById('our-discount-section');
            if (discountSection) {
                const headerHeight = 100;
                const elementPosition = discountSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    };

    // Close menus when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
                setShowUserMenu(false);
            }
            if (productsMenuRef.current && !productsMenuRef.current.contains(event.target as Node)) {
                setShowProductsMenu(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Handle logout
    const handleLogout = () => {
        if (window.confirm('Are you sure you want to logout?')) {
            logout();
            setShowUserMenu(false);
            navigate('/');
        }
    };

    // Phone search functions
    const Phone_search = () => (
        <div ref={phone_search_ref} className='fixed inset-0 bg-black/50 backdrop-blur-sm z-50 hidden items-center justify-center p-4 animate-fade-in'>
            <div className='bg-white rounded-2xl p-6 w-full max-w-lg shadow-2xl transform transition-all'>
                <div className='flex justify-between items-center mb-4'>
                    <h3 className='text-xl font-bold text-gray-800'>Search Products</h3>
                    <button 
                        onClick={Close_phone_search} 
                        className='w-10 h-10 flexcenter rounded-full bg-gray-200 hover:bg-red-500 hover:text-white transition-all duration-300'
                    >
                        ✕
                    </button>
                </div>
                <Phone_srch />
            </div>
        </div>
    );

    const Open_phone_search = () => {
        phone_search_ref.current?.classList.add("flex");
    };

    const Close_phone_search = () => {
        phone_search_ref.current?.classList.remove("flex");
    };

    // Shopping cart
    const openclose_shop = () => {
        const shopp = document.querySelector(".shopping");
        if (shopp) {
            shopp.classList.toggle("flex");
        }
    };

    return (
        <>
            <style>{`
                .header {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    z-index: 40;
                    transition: all 0.3s;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                }

                .user-menu-dropdown {
                    position: absolute;
                    top: calc(100% + 0.5rem);
                    right: 0;
                    background: white;
                    border-radius: 12px;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                    min-width: 250px;
                    overflow: hidden;
                    animation: slideDown 0.3s ease;
                    z-index: 100;
                }

                .products-dropdown {
                    position: absolute;
                    top: calc(100% + 0.5rem);
                    left: 0;
                    background: white;
                    border-radius: 12px;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                    min-width: 200px;
                    overflow: hidden;
                    animation: slideDown 0.3s ease;
                    z-index: 100;
                }

                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .user-menu-item, .products-menu-item {
                    padding: 0.75rem 1rem;
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    cursor: pointer;
                    transition: all 0.2s;
                    color: #374151;
                    text-decoration: none;
                }

                .user-menu-item:hover, .products-menu-item:hover {
                    background: #f3f4f6;
                }

                .user-menu-item.logout:hover {
                    background: #fee2e2;
                    color: #dc2626;
                }

                .user-avatar {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #ea580c, #f97316);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    font-weight: bold;
                    font-size: 1rem;
                    cursor: pointer;
                    transition: all 0.3s;
                }

                .user-avatar:hover {
                    transform: scale(1.1);
                    box-shadow: 0 4px 12px rgba(234, 88, 12, 0.4);
                }

                .login-btn {
                    background: linear-gradient(135deg, #ea580c, #f97316);
                    color: white;
                    padding: 0.5rem 1.5rem;
                    border-radius: 8px;
                    font-weight: 600;
                    transition: all 0.3s;
                    border: none;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    text-decoration: none;
                }

                .login-btn:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(234, 88, 12, 0.4);
                }

                .flexcenter {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                @keyframes pulse-slow {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.8; }
                }

                .animate-pulse-slow {
                    animation: pulse-slow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
                }

                .navbar-unified {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 1rem;
                    width: 100%;
                    padding: 0.75rem 1.5rem;
                }

                @media (max-width: 1024px) {
                    .navbar-unified {
                        flex-wrap: wrap;
                    }
                }
            `}</style>

            <header className='header'>
                <nav className='bg-gradient-to-r from-gray-800 via-gray-900 to-gray-800 transition-all duration-300'>
                    <div className='navbar-unified'>
                        {/*============ LEFT SECTION: LOGO + NAV ==============*/}
                        <div className='flex items-center gap-4'>
                            {/*============ LOGO ==============*/}
                            <Link to={isAuthenticated ? "/home" : "/"} className='text-white text-3xl font-bold hover:scale-105 transition-transform duration-300 flex-shrink-0'>
                                Ridex<span className='text-orange-500 text-4xl'>.</span>
                            </Link>

                            {/*=========== MAIN NAVIGATION ================*/}
                            <ul className='hidden lg:flex items-center gap-1'>
                                {/* ✅ PRODUCTS avec dropdown (remplace HOME) */}
                                <li className='relative' ref={productsMenuRef}>
                                    <button 
                                        onClick={() => setShowProductsMenu(!showProductsMenu)}
                                        className='flex items-center gap-2 px-3 py-2 text-white font-medium rounded-lg hover:bg-white/10 transition-all duration-300'
                                    >
                                        PRODUCTS
                                        <img 
                                            src={down} 
                                            alt="dropdown" 
                                            className={`w-3 transition-transform duration-300 ${showProductsMenu ? 'rotate-180' : ''}`}
                                        />
                                    </button>

                                    {/* Products Dropdown Menu */}
                                    {showProductsMenu && (
                                        <div className='products-dropdown'>
                                            <Link 
                                                to="/products/all" 
                                                className='products-menu-item'
                                                onClick={() => setShowProductsMenu(false)}
                                            >
                                                <span>📦</span>
                                                <span className='font-medium'>All Products</span>
                                            </Link>
                                            <Link 
                                                to="/products/technology" 
                                                className='products-menu-item'
                                                onClick={() => setShowProductsMenu(false)}
                                            >
                                                <span>🖥️</span>
                                                <span className='font-medium'>Technology</span>
                                            </Link>
                                            <Link 
                                                to="/products/informatic" 
                                                className='products-menu-item'
                                                onClick={() => setShowProductsMenu(false)}
                                            >
                                                <span>💻</span>
                                                <span className='font-medium'>Informatic</span>
                                            </Link>
                                            <Link 
                                                to="/products/sports" 
                                                className='products-menu-item'
                                                onClick={() => setShowProductsMenu(false)}
                                            >
                                                <span>⚽</span>
                                                <span className='font-medium'>Sports</span>
                                            </Link>
                                            <Link 
                                                to="/products/video-games" 
                                                className='products-menu-item'
                                                onClick={() => setShowProductsMenu(false)}
                                            >
                                                <span>🎮</span>
                                                <span className='font-medium'>Video Games</span>
                                            </Link>
                                        </div>
                                    )}
                                </li>

                                {/* ✅ DISCOUNT Button - Scroll vers section */}
                                <li>
                                    <button
                                        onClick={scrollToDiscount}
                                        className='px-3 py-2 text-white font-medium rounded-lg hover:bg-white/10 transition-all duration-300'
                                    >
                                        DISCOUNT
                                    </button>
                                </li>
                                
                                {/* Customer Services Link */}
                                <li className='hidden xl:block'>
                                    <Link 
                                        to="/customer-services" 
                                        className='px-3 py-2 text-white font-medium rounded-lg hover:bg-white/10 transition-all duration-300'
                                    >
                                        Customer Services
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/*========= CENTER: BANNER ======*/}
                        <div className='hidden lg:flex items-center gap-3 bg-gradient-to-r from-orange-400 to-orange-500 px-4 py-2 rounded-full shadow-lg animate-pulse-slow'>
                            <img 
                                className='h-6 w-6' 
                                src="https://www.gifss.com/robot/images/gif-robot.gif" 
                                alt="robot" 
                            />
                            <span className='text-white font-semibold text-xs whitespace-nowrap'>
                                {pub_val}
                            </span>
                        </div>

                        {/*===== RIGHT SECTION: SEARCH + STATUS + USER ======*/}
                        <div className='flex items-center gap-2'>
                            {/* Search Bar */}
                            <div className='hidden md:block'>
                                <Search_bar />
                            </div>

                            {/* Status Indicator */}
                            <div className='hidden xl:flex items-center gap-2 bg-white/10 px-3 py-2 rounded-lg'>
                                <span className='w-2 h-2 bg-blue-400 rounded-full animate-pulse'></span>
                                <span className='text-white text-xs font-mono'>
                                    {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>

                            {/* User Section */}
                            {isAuthenticated ? (
                                <>
                                    {/* Admin Panel Button */}
                                    {isAdmin && (
                                        <Link 
                                            to="/admin" 
                                            className='hidden lg:flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-purple-600 to-purple-500 rounded-lg text-white text-sm font-semibold hover:from-purple-700 hover:to-purple-600 transition-all duration-300 hover:scale-105'
                                        >
                                            👑 Admin
                                        </Link>
                                    )}

                                    {/* User Avatar Menu */}
                                    <div className='relative' ref={userMenuRef}>
                                        <div 
                                            className='user-avatar'
                                            onClick={() => setShowUserMenu(!showUserMenu)}
                                        >
                                            {user?.name?.charAt(0).toUpperCase() || 'U'}
                                        </div>

                                        {/* Dropdown Menu */}
                                        {showUserMenu && (
                                            <div className='user-menu-dropdown'>
                                                {/* User Info */}
                                                <div className='p-4 bg-gradient-to-r from-orange-50 to-orange-100 border-b border-orange-200'>
                                                    <div className='flex items-center gap-3'>
                                                        <div className='w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flexcenter text-white font-bold text-lg'>
                                                            {user?.name?.charAt(0).toUpperCase()}
                                                        </div>
                                                        <div>
                                                            <p className='font-bold text-gray-800'>{user?.name}</p>
                                                            <p className='text-sm text-gray-600'>{user?.email}</p>
                                                            <span className='inline-block mt-1 px-2 py-0.5 bg-orange-500 text-white text-xs font-semibold rounded-full'>
                                                                {user?.role}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Menu Items */}
                                                <div className='py-2'>
                                                    <Link 
                                                        to="/profile" 
                                                        className='user-menu-item'
                                                        onClick={() => setShowUserMenu(false)}
                                                    >
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                        </svg>
                                                        <span className='font-medium'>My Profile</span>
                                                    </Link>

                                                    <Link 
                                                        to="/orders" 
                                                        className='user-menu-item'
                                                        onClick={() => setShowUserMenu(false)}
                                                    >
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                                        </svg>
                                                        <span className='font-medium'>My Orders</span>
                                                    </Link>

                                                    <Link 
                                                        to="/wishlist" 
                                                        className='user-menu-item'
                                                        onClick={() => setShowUserMenu(false)}
                                                    >
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                                        </svg>
                                                        <span className='font-medium'>Wishlist</span>
                                                    </Link>

                                                    {isAdmin && (
                                                        <Link 
                                                            to="/admin" 
                                                            className='user-menu-item'
                                                            onClick={() => setShowUserMenu(false)}
                                                        >
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                            </svg>
                                                            <span className='font-medium'>Admin Panel</span>
                                                        </Link>
                                                    )}
                                                </div>

                                                {/* Logout */}
                                                <div className='border-t border-gray-200'>
                                                    <button 
                                                        onClick={handleLogout}
                                                        className='user-menu-item logout w-full text-left'
                                                    >
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                                        </svg>
                                                        <span className='font-medium'>Logout</span>
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </>
                            ) : (
                                <Link to="/" className='login-btn text-sm'>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                                    </svg>
                                    Login
                                </Link>
                            )}

                            {/* Wishlist */}
                            <button 
                                onClick={() => navigate('/wishlist')}
                                className='hidden sm:flex w-10 h-10 items-center justify-center bg-white/10 rounded-lg hover:bg-red-500 hover:scale-110 transition-all duration-300 group'
                                title="Wishlist"
                            >
                                <img src={heart} alt="wishlist" className='w-5 group-hover:scale-110 transition-transform' />
                            </button>

                            {/* Shopping Cart */}
                            <button 
                                onClick={openclose_shop} 
                                className='relative w-10 h-10 flexcenter bg-white/10 rounded-lg hover:bg-orange-500 hover:scale-110 transition-all duration-300 group'
                                title="Shopping Cart"
                            >
                                {shop_num > 0 && (
                                    <span className='absolute -top-2 -right-2 w-5 h-5 flexcenter bg-red-500 text-white text-xs font-bold rounded-full animate-bounce'>
                                        {shop_num}
                                    </span>
                                )}
                                <img src={shop} alt="cart" className='w-5 group-hover:scale-110 transition-transform' />
                            </button>
                        </div>
                    </div>
                </nav>

                <Phone_search />
            </header>
        </>
    );
};

export default Header;