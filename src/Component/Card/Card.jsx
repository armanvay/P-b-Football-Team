import React, { use, useState } from "react";
import Show from "./Show";
import Select from "../Select/Select";
import { MdAttachMoney } from "react-icons/md";

const Card = ({ player, coine, setCoine }) => {
  const allPlayer = use(player);

  const [show, SetShow] = useState("show");
   const [seletePlayer, setSeletPlayer] = useState([]);

  return (
    <div className="w-11/12 mx-auto">
      <div className="md:flex justify-between items-center my-6">
        <div>
          {show === "show" ? (
            <h1 className="font-bold text-2xl">
              Available Players( {allPlayer.length})
            </h1>
          ) : (
            <h1 className="font-bold text-2xl">Selected Player</h1>
          )}
        </div>
        <div>
          <button className="btn font-bold mr-3">
            My Money : {coine}
            <MdAttachMoney className="size-5 text-yellow-500"></MdAttachMoney>
          </button>
          <button
            onClick={() => SetShow("show")}
            className={`btn mr-3 font-bold ${show === "show" ? "bg-green-500" : ""}`}
          >
            Show
          </button>
          <button
            onClick={() => SetShow("Select Player")}
            className={`btn mr-3 font-bold ${show === "Select Player" ? "bg-yellow-500" : ""}`}
          >
            Select Player ({allPlayer.length}/{seletePlayer.length})
          </button>
        </div>
      </div>

      {show === "show" ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allPlayer.map((player, i) => (
            <Show
              seletePlayer={seletePlayer}
              setSeletPlayer={setSeletPlayer}
              key={i}
              player={player}
              coine={coine}
              setCoine={setCoine}
            ></Show>
          ))}
        </div>
      ) : (
        <Select
          coine={coine}
          setCoine={setCoine}
          seletePlayer={seletePlayer}
          setSeletPlayer={setSeletPlayer}
        ></Select>
      )}
    </div>
  );
};

export default Card;
