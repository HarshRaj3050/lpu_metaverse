import React from "react";
import Purpose from "./home/Purpose";

const HeroAbout = () => {
  return (
    <div className="min-h-screen bg-[#0a0e1a] flex  px-10 md:px-20  relative overflow-hidden">
      
      {/* Background subtle glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(30,60,120,0.3),transparent_70%)] pointer-events-none" />

      <Purpose></Purpose>
    </div>
  );
};

export default HeroAbout;