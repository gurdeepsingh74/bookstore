import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { FaBarsStaggered, FaBlog, FaXmark } from 'react-icons/fa6'
import '../App.css'

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSticky, setIsSticky] = useState(false);

    //toggle menu
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    }

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                setIsSticky(true);
            }
            else {
                setIsSticky(false)
            }
        }
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.addEventListener('scroll', handleScroll);
        }
    }, []);
    //navitems here
    const navItems = [
        { link: "Home", path: "/" },
        { link: "About", path: "/about" },
        { link: "Shop", path: "/shop" },
        { link: "Sell Your Book", path: "/admin/dashboard" },
        { link: "Blog", path: "/blog" },
    ]
    return (
        <header className='w-full bg-transparent fixed top-0 left-0 right-0 transition-all ease-in duration-300'>
            <nav className={`py-4 lg:px-24 px-4 ${isSticky ? "sticky top-0 left-0 right-0 bg-blue-300" : ""}`}>
                <div className='flex justify-between items-center text-base gap-8'>
                    {/* insert logo */}
                    <Link to='/' className='text-2xl font-bold text-blue-700 flex items-center gap-2'>
                        <FaBlog className='inline-block' />Books</Link>
                    {/* nav items here for large devices */}
                    <ul className='md:flex space-x-12 hidden'>
                        {
                            navItems.map(({ link, path }) => <Link key={path} to={path}
                                className='block text-base text-balck uppercase cursor-pointer 
                         hover:text-red-700 text-black' >{link}</Link>)
                        }
                    </ul>
                    {/* btn for lg devices */}
                    <div className='space-x-12 lg:flex items-center hidden'>
                        <button><FaBarsStaggered className='w-5 hover:text-blue-500' /></button>
                    </div>

                    {/* menu btn for the mobile devices */}
                    <div className='md:hidden'>
                        <button onClick={toggleMenu} className='text-black focus:outline-none'>
                            {
                                isMenuOpen ? <FaXmark className='h-5 w-5 text-black' /> : <FaBarsStaggered className='h-5 w-5 text-black' />
                            }
                        </button>
                    </div>
                </div>
                {/* navigatons for sm devices */}
                <div className={`space-y-4 px-4 mt-17  py-7 bg-blue-700 ${isMenuOpen ? "block fixed top-0 right-0 left-0" : "hidden"}`}>
                    {
                        navItems.map(({ link, path }) => <Link key={path} to={path}
                            className='block text-base uppercase text-black cursor-pointer ' >{link}</Link>)
                    }
                </div>
            </nav>
        </header>
    )
}

export default Navbar


// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { FaBlog  } from "react-icons/fa"; // Changed to an available icon

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isSticky, setIsSticky] = useState(false);

//   // Toggle menu function
//   const toggleMenu = () => {
//     setIsMenuOpen(!isMenuOpen);
//   };

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsSticky(window.scrollY > 100);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => {
//       window.removeEventListener("scroll", handleScroll); // Corrected cleanup
//     };
//   }, []);

//   // Navigation items
//   const navItems = [
//     { link: "Home", path: "/" },
//     { link: "About", path: "/about" },
//     { link: "Shop", path: "/shop" },
//     { link: "Sell Your Book", path: "/admin/dashboard" },
//     { link: "Blog", path: "/blog" },
//   ];

//   return (
//     <header className={isSticky ? "sticky-nav" : ""}>
//       <nav>
//         <div>
//           {/* Logo */}
//           <Link to="/">
//             <FaBlog /> Books
//           </Link>
//         </div>

//         {/* Navigation menu */}
//         <ul>
//           {navItems.map((item, index) => (
//             <li key={index}>
//               <Link to={item.path}>{item.link}</Link>
//             </li>
//           ))}
//         </ul>

//         {/* Menu Toggle Button */}
//         <button onClick={toggleMenu}>
//           {isMenuOpen ? "Close" : "Open"} Menu
//         </button>
//       </nav>
//     </header>
//   );
// };

// export default Navbar;
