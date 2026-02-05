import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { maps, user, heart, shop, srch, down, menu } from '../assets/Shareimg';
import { Search_bar, Nav_search, Phone_srch } from './children/Search_bar';

const Header = () => {
    const [position, setPosition] = useState("TUNIS");
    const [pub_val, setPub_val] = useState("Welcome to Ridex - Your Shopping Destination! 🎉");
    const [shop_num, setShop_num] = useState(0);
    const [isScrolled, setIsScrolled] = useState(false);
    const phone_search_ref = useRef<HTMLDivElement>(null);

    const nav1_link_list = [
        { NAME: "HOME", LINK: "/home" },
        { NAME: `${position}`, LINK: "/location" },
        { NAME: "DISCOUNT", LINK: "/DISCOUNT" },
    ];

    // Effet de scroll pour la navbar
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Search phone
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

    // Sidebar
    const Openside = () => {
        const sidebar = document.querySelector(".side");
        sidebar?.classList.toggle("left-0");
    };

    // Shopping cart
    let test_shop = true;
    const openclose_shop = () => {
        const shopp = document.querySelector(".shopping");
        if (shopp && test_shop) {
            shopp.classList.add("flex");
            test_shop = !test_shop;
        } else {
            shopp?.classList.remove("flex");
            test_shop = !test_shop;
        }
    };

    return (
        <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'shadow-lg' : ''}`}>
            {/*=============== FIRST NAVIGATION ==============*/}
            <nav className='bg-gradient-to-r from-gray-800 via-gray-900 to-gray-800 px-6 py-3 transition-all duration-300'>
                <div className='max-w-[1400px] mx-auto flex items-center justify-between gap-4'>
                    {/*============ LOGO ==============*/}
                    <Link to="/" className='logo text-white text-3xl font-bold hover:scale-105 transition-transform duration-300 flex-shrink-0'>
                        Ridex<span className='text-orange-500 text-4xl'>.</span>
                    </Link>

                    {/*======= MOBILE MENU BUTTON =============*/}
                    <button 
                        onClick={Openside}
                        className='lg:hidden w-10 h-10 flexcenter bg-white/10 rounded-lg hover:bg-white/20 transition-all'
                    >
                        <img src={menu} alt="menu" className='w-6' />
                    </button>

                    {/*=========== NAVIGATION LINKS ================*/}
                    <ul className='hidden lg:flex items-center gap-2'>
                        {nav1_link_list.map((lnk, index) => (
                            <li key={index}>
                                <Link 
                                    to={lnk.LINK} 
                                    className='flex items-center gap-2 px-4 py-2 text-white font-medium rounded-lg hover:bg-white/10 transition-all duration-300 group'
                                >
                                    {index === 1 && (
                                        <img 
                                            src={maps} 
                                            alt="location" 
                                            className='w-4 h-4 group-hover:scale-110 transition-transform' 
                                        />
                                    )}
                                    {lnk.NAME}
                                    {index === 1 && (
                                        <svg className="w-4 h-4 group-hover:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    )}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/*========= PUBLIC BANNER ======*/}
                    <div className='hidden md:flex items-center gap-3 bg-gradient-to-r from-orange-400 to-orange-500 px-6 py-2 rounded-full shadow-lg flex-shrink-0 animate-pulse-slow'>
                        <img 
                            className='h-8 w-8' 
                            src="https://www.gifss.com/robot/images/gif-robot.gif" 
                            alt="robot" 
                        />
                        <span className='text-white font-semibold text-sm whitespace-nowrap'>
                            {pub_val}
                        </span>
                    </div>

                    {/*===== SEARCH BAR DESKTOP =======*/}
                    <div className='hidden xl:block flex-1 max-w-md'>
                        <Nav_search />
                    </div>

                    {/*===== SEARCH BUTTON MOBILE =======*/}
                    <button 
                        onClick={Open_phone_search} 
                        className='xl:hidden w-10 h-10 flexcenter bg-white/10 rounded-lg hover:bg-white/20 transition-all'
                    >
                        <img src={srch} alt="search" className='w-5' />
                    </button>
                    <Phone_search />

                    {/*===== ACTION BUTTONS =======*/}
                    <div className='flex items-center gap-3'>
                        <Link 
                            to="/sign" 
                            className='hidden sm:flex w-10 h-10 items-center justify-center bg-white/10 rounded-lg hover:bg-orange-500 hover:scale-110 transition-all duration-300 group'
                            title="Sign In"
                        >
                            <img src={user} alt="user" className='w-5 group-hover:scale-110 transition-transform' />
                        </Link>

                        <button 
                            className='hidden sm:flex w-10 h-10 items-center justify-center bg-white/10 rounded-lg hover:bg-red-500 hover:scale-110 transition-all duration-300 group'
                            title="Wishlist"
                        >
                            <img src={heart} alt="wishlist" className='w-5 group-hover:scale-110 transition-transform' />
                        </button>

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

            {/*========== SECOND NAVIGATION ==============*/}
            <nav className='bg-gradient-to-r from-gray-700 via-gray-800 to-gray-700 px-6 py-3 border-t border-white/10'>
                <div className='max-w-[1400px] mx-auto flex items-center justify-between gap-4'>
                    <div className='flex items-center gap-6'>
                        {/*======= SIDEBAR BUTTON =============*/}
                        <button 
                            onClick={Openside} 
                            className='hidden lg:flex w-10 h-10 items-center justify-center bg-orange-500 rounded-lg hover:bg-orange-600 hover:scale-110 transition-all duration-300 shadow-lg'
                        >
                            <img src={menu} alt="menu" className='w-5' />
                        </button>

                        {/*============ NAVIGATION MENU ==================*/}
                        <ul className='flex items-center gap-1'>
                            <li className='hidden xl:block'>
                                <button className='px-4 py-2 text-orange-400 font-semibold rounded-lg hover:bg-white/10 transition-all duration-300'>
                                    Donation
                                </button>
                            </li>
                            <li className='hidden lg:block'>
                                <Link 
                                    to="#" 
                                    className='px-4 py-2 text-orange-400 font-semibold rounded-lg hover:bg-white/10 transition-all duration-300'
                                >
                                    Latest News
                                </Link>
                            </li>
                            <li>
                                <Link 
                                    to="#" 
                                    className='px-4 py-2 text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-300'
                                >
                                    Customer Services
                                </Link>
                            </li>
                            <li className='relative group'>
                                <Link 
                                    to="#" 
                                    className='flex items-center gap-2 px-4 py-2 text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-300'
                                >
                                    Products
                                    <img 
                                        src={down} 
                                        alt="dropdown" 
                                        className='w-4 group-hover:rotate-180 transition-transform duration-300' 
                                    />
                                </Link>
                                {/* Dropdown Menu */}
                                <div className='absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 overflow-hidden'>
                                    <Link to="#" className='block px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors'>
                                        Electronics
                                    </Link>
                                    <Link to="#" className='block px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors'>
                                        Fashion
                                    </Link>
                                    <Link to="#" className='block px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors'>
                                        Home & Garden
                                    </Link>
                                    <Link to="#" className='block px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors'>
                                        Sports
                                    </Link>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/*========= STATUS & SEARCH =========*/}
                    <div className='flex items-center gap-4'>
                        {/*========= CONNECTION STATUS =========*/}
                        <div className='hidden md:flex items-center gap-3 bg-white/10 px-4 py-2 rounded-lg'>
                            <div className='relative flex items-center gap-2'>
                                <span className='w-2 h-2 bg-blue-400 rounded-full animate-pulse'></span>
                                <span className='text-blue-400 text-sm font-medium'>Loading</span>
                            </div>
                            <span className='text-white text-sm font-mono'>
                                {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>

                        {/*===== SEARCH BAR =======*/}
                        <div className='hidden md:block flex-1 max-w-md'>
                            <Search_bar />
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Header;