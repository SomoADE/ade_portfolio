import React from "react";
import MobileNav from "./MobileNav";
import Nav from "./Nav";

const ResponsiveNav = () => {
  const NavComponent = Nav as unknown as React.ComponentType;

  return <div>
    <NavComponent />
    <MobileNav />
  </div>;
  
};

export default ResponsiveNav;