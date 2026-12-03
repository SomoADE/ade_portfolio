import React from "react";
import Hero from "./Hero/Hero";

const HeroComponent = Hero as unknown as React.ComponentType;

const Home = () => {
  return (
  <div className="overflow-hidden">
    <HeroComponent />
  </div>
  );
};

export default Home;