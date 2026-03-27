import React, { useState } from "react";
import { FaStar } from "react-icons/fa6";
import { FaUserAlt } from "react-icons/fa";
import { toast } from "react-toastify";


const Show = ({ player, coine, setCoine, seletePlayer, setSeletPlayer }) => {
  const [isSelect, setIsSelect] = useState(false);

  const handleSelectPlayer = () => {
    if (coine < player.price) {
      toast.warning("Your money is low! You cannot afford this player.");
      return;
    }

    const newCoine = coine - player.price;

    setCoine(newCoine);
    setIsSelect(true);
    setSeletPlayer([...seletePlayer, player]);

    toast(`✅ ${player.player_name} has been selected!`);
  };

  return (
    <div className="card bg-base-100 shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden rounded-3xl h-full group">
      <figure className="relative overflow-hidden">
        <img
          className="h-60 w-full object-cover transition-all duration-700 group-hover:scale-110"
          src={player.img}
          alt={player.player_name}
        />

        <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full flex items-center gap-1 text-sm font-bold transition-all duration-300 group-hover:bg-black/80">
          <FaStar className="text-yellow-400" />
          {player.rating}
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </figure>

      <div className="card-body p-5">
        <h2 className="card-title text-xl flex items-center gap-2 transition-colors duration-300 group-hover:text-primary">
          <FaUserAlt className="text-gray-500 group-hover:text-primary transition-colors duration-300" />
          {player.player_name}
        </h2>

        <div className="flex justify-between text-sm mt-2">
          <p className="font-medium text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
            Club:{" "}
            <span className="font-semibold text-gray-800">{player.club}</span>
          </p>
          <p className="font-medium text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
            Position:{" "}
            <span className="font-semibold text-gray-800">
              {player.position}
            </span>
          </p>
        </div>

        <hr className="my-4 border-gray-200" />

        <div className="flex justify-between items-center">
          <p className="font-medium text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
            Country:{" "}
            <span className="font-semibold text-gray-800">
              {player.country}
            </span>
          </p>
        </div>

        <div className="card-actions mt-6 flex justify-between items-center">
          <button className="btn bg-yellow-100 hover:bg-yellow-200 text-yellow-800 font-bold border-none transition-all duration-300">
            💰 {player.price}
          </button>

          <button
            onClick={handleSelectPlayer}
            className={`btn font-bold px-6 transition-all duration-300 ${
              isSelect
                ? "btn-success text-white scale-95"
                : "btn-primary hover:btn-primary hover:scale-105 active:scale-95"
            }`}
            disabled={isSelect}
          >
            {isSelect ? "✅ Selected" : "Choose Player"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Show;
