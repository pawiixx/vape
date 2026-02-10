import React from 'react'
import "flowbite";
import { Navbar, Pagination as FlowPagination } from "flowbite-react";
import Logo from '../assets/logo1.png'

const Header: React.FC = () => {
  return (
    <Navbar
        fluid
        rounded={false}
        className='fixed top-0 left-0 right-0 z-50 bg-[#3B4DCC]/80 backdrop-blur'
    >
        <Navbar.Brand href='#'>
           <div>
                <div className=''></div>
           </div>
        </Navbar.Brand>

    </Navbar>
  )
}

export default Header