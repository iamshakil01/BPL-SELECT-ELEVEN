import React from 'react';
import navImg from '../../assets/logo.png'
import coin from '../../assets/DoubleDollar.png'


const Navbar = () => {
    return (
        <div className="navbar max-w-[1200px] mx-auto">
            <div className="flex-1">
                <a className="btn btn-ghost text-xl">
                    <img className='w-[60px] h-[60px]' src={navImg} alt="" />
                </a>
            </div>
            <div className="flex items-center">
                <span className='mr-1'>600000</span>
                <span className='mr-1'> Coin</span>
                <img src={coin} alt="" />
            </div>
        </div>
    );
};

export default Navbar;