import React from "react";
import NavItems from "./Navitems";

function Navbar() {
  return (
    <>
      <div className="flex justify-between p-4 lg:py-8 lg:px-0">
        <div className="flex items-center gap-5 lg:gap-10 ">
          <img className="lg:hidden" src="/images/icon-menu.svg" alt="menu" />
          <img src="/images/logo.svg" alt="logo" />
          <NavItems />
        </div>
        <div className="flex items-center gap-8">
          <img src="/images/icon-cart.svg" alt="cart" />
          <img className="w-8" src="/images/image-avatar.png" alt="profile" />
        </div>
      </div>
      <hr className="border-[0.5] hidden lg:block border-Grayish-blue" />
    </>
  );
}

export default Navbar;
