import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-black flex justify-between items-center px-[20px] md:px-[40px] lg:px-[80px] py-[10px]">
      
      <div>
        <img className="w-[120px] md:w-[150px]" src="/Bean Scene (1).png" alt="logo" />
      </div>

      <ul className="hidden md:flex gap-[20px] lg:gap-[40px]">
        <li><a className="text-white text-[14px] font-medium" href="">Menu</a></li>
        <li><a className="text-white text-[14px] font-medium" href="">Home</a></li>
        <li><a className="text-white text-[14px] font-medium" href="">About Us</a></li>
        <li><a className="text-white text-[14px] font-medium" href="">Contact Us</a></li>
      </ul>

      <div className="flex gap-[10px] md:gap-[20px]">
        <button className="bg-transparent text-white py-[8px] hidden md:flex md:py-[4px] text-[14px] font-medium">
          Sign In
        </button>

        <button className="text-white bg-[rgba(249,192,106,1)] py-[8px] md:py-[4px] px-[16px] md:px-[20px] rounded-[24px] text-[14px] font-medium">
          Sign Up
        </button>
      </div>

    </nav>
  );
};

export default Navbar;