import React from "react";
import logss from '../../assets/image copy.png'

const HeroFooter = () => {
  return (
    <div
      className="h-[80vh] bg-cover bg-center relative overflow-hidden  mt-10"
      style={{
        backgroundImage: `url('${logss}')`,
      }}
    >

      <div className="relative z-10 flex flex-col justify-center items-center h-full text-white text-center px-6">
        <div className="flex justify-center items-center gap-4 mb-6">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">
            Play Like Champions
          </h1>
          <span className="text-7xl">⚽</span>
        </div>

        <p className="text-xl md:text-2xl text-black font-bold mb-10 max-w-2xl mx-auto">
          Join our team and feel the passion of football
        </p>

        <div className="flex flex-col sm:flex-row gap-5">
          <button className="bg-red-600 hover:bg-red-700 px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-300">
            Join Team
          </button>
          <button className="border-2 border-white hover:bg-white hover:text-black px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-300">
            Watch Match
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroFooter;
