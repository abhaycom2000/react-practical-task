import React, { useContext, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import Assets from './Assets/assets';

const Navbar = ({ user, onLogout }) => {
    const navigate = useNavigate()
    const [showMenu, setShowMenu] = useState(false)

    return (
        <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400'>
            <img onClick={() => { navigate('/'); window.scrollTo(0, 0) }} className='w-44 cursor-pointer' src={Assets.Logo} alt="" />
            <ul className='hidden md:flex items-start gap-5 font-medium'>
                {user ? <><NavLink to={"/"}>
                    <li className='py-1'>HOME</li>
                    <hr className='border-none outline-none h-0.5 bg-[#5f6FFF] w-3/5 m-auto hidden' />
                </NavLink >
                    <NavLink to={"/products"}>
                        <li className='py-1'>ALL Products</li>
                        <hr className='border-none outline-none h-0.5 bg-[#5f6FFF] w-3/5 m-auto hidden' />
                    </NavLink></> : ""}
            </ul>
            <div className='flex items-center gap-4'>
                {
                    user
                        ? <div className='flex items-center gap-2 cursor-pointer group relative'>
                            <p onClick={() => onLogout(navigate('/login'))} className='bg-[#5f6FFF] cursor-pointer text-white px-8 py-3 font-medium rounded-full font-light hidden md:block'>Logout</p>
                            <p className='hidden md:block text-xl'>{user.username}</p>
                            <img className='w-8 rounded-full' src={Assets.profile_pic} alt="" />
                        </div>
                        : <button onClick={() => navigate('/login')} className='bg-[#5f6FFF] cursor-pointer text-white px-8 py-3 rounded-full font-light hidden md:block'>Login</button>
                }
                <img onClick={() => setShowMenu(true)} className='w-6 md:hidden' src={Assets.menu_icon} alt="" />
                {/* mobile mene  */}
                <div className={`${showMenu ? 'fixed w-full' : 'h-0 w-0'} md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}>
                    <div className='flex items-center justify-between px-5 py-6'>
                        <img className='w-36' src={Assets.Logo} alt="" />
                        <img className='w-7' onClick={() => setShowMenu(false)} src={Assets.cross_icon} alt="" />
                    </div>
                    <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
                        <NavLink onClick={() => setShowMenu(false)} to={'/'}><p className="px-4 py-2 rounded inline-block" > HOME</p></NavLink>
                        <NavLink onClick={() => setShowMenu(false)} to={"/products"}><p className="px-4 py-2 rounded inline-block" > ALL Products</p></NavLink>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
