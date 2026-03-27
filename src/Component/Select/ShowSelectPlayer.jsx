import React from "react";
import { FaUser } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

const ShowSelectPlayer = ({ seletePlayer, handelDelete }) => {
  console.log(seletePlayer, "Playear");

  return (
    <div
      className="group relative flex justify-between border border-gray-200 p-4 items-center rounded-3xl mb-4 
                 bg-white overflow-hidden
                 hover:shadow-2xl hover:scale-[1.03] 
                 transition-all duration-500 ease-out">

      <div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent-translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"/>

      <div className="flex items-center gap-5 relative z-10">
        <div className="relative">
          <img className="w-20 h-20 object-cover rounded-3xl transition-all duration-500 
                       group-hover:scale-110 group-hover:rotate-3 shadow-md"
            src={seletePlayer.img}
            alt={seletePlayer.player_name}
          />
          <div
            className="absolute inset-0 rounded-3xl border-2 border-emerald-400 scale-90 opacity-0 
                          group-hover:scale-110 group-hover:opacity-30 transition-all duration-500"
          />
        </div>

        <div>
          <h2
            className="font-bold text-2xl flex items-center gap-3 text-gray-800 
                         group-hover:text-emerald-700 transition-colors duration-300"
          >
            <FaUser className="text-gray-400 group-hover:text-emerald-500 transition-colors duration-300" />
            {seletePlayer.player_name}
          </h2>
          <h3 className="font-semibold text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
            {seletePlayer.position}
          </h3>
          <h1
            className="font-bold text-xl text-emerald-600 group-hover:text-emerald-700 
                         transition-all duration-300"
          >
            {seletePlayer.price} $
          </h1>
        </div>
      </div>

      <div className="relative z-10">
        <button
          className="w-12 h-12 flex justify-center items-center rounded-2xl border border-red-200 
                     text-red-500 bg-white
                     hover:bg-red-500 hover:text-white hover:border-red-500 
                     hover:scale-125 active:scale-90 
                     transition-all duration-300 ease-out
                     shadow-sm hover:shadow-lg"
          onClick={() => handelDelete(seletePlayer)}
        >
          <MdDelete
            size={24}
            className="transition-transform duration-300 group-hover:rotate-12"
          />
        </button>
      </div>
    </div>
  );
};

export default ShowSelectPlayer;
