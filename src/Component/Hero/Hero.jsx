import React from "react";
import hero from "../../assets/image.png";

const Hero = () => {
  return (
    <div className="mt-5 max-w-11/12 mx-auto">
      <div
        className="h-96 bg-cover bg-center flex items-center justify-center text-center px-4"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),url(${hero})`,
        }}
      >
        <h1 className="font-bold text-yellow-50 text-3xl">
          <span className=" text-4xl underline text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500">
            Welcome
          </span>
          <br /> to the world of football where passion meets greatness. Explore
          top players, teams, and unforgettable moments. <br />
          <button className="btn mt-4">Show Live</button>
        </h1>
      </div>
    </div>
  );
};

export default Hero;
