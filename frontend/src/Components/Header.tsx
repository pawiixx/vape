import React, { useEffect, useState } from 'react'
import { Navbar, NavbarBrand, NavbarToggle, NavbarCollapse, NavbarLink} from "flowbite-react";
import logo from "../assets/logo1.png"

export default function Header() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

  return (
    <Navbar
        fluid
        rounded={false}
        className={`
            fixed left-0 right-0 z-50 transition-all duration-300 ease-out ${
                scrolled ? "top-3 mx-3 rounded-2xl bg-[#3B4DCC]/60 backdrop-blur-md shadow-lg" : "top-0 bg-[#3B4DCC]"
            }
            `}
    >
        <NavbarBrand href='#'>
            <div className='flex justify-center items-center gap-5'>
                <div className='w-16 h-16'><img src={logo} alt="logo" /></div>
                <span className='text-4xl font-bold text-white'>
                    merry <span className='text-blue-600'>shop</span>
                </span>
            </div>

        </NavbarBrand>

        <NavbarToggle />
        
        <NavbarCollapse>
            <NavbarLink href='#' className='text-white'>
                Telegram
            </NavbarLink>
            <NavbarLink href='#' className='text-white'>
                Opinie
            </NavbarLink>
        </NavbarCollapse>
    </Navbar>
  )
}
