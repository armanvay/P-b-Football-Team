import React from 'react';
import ShowSelectPlayer from './ShowSelectPlayer';
 

const Select = ({ coine, setCoine, seletePlayer, setSeletPlayer }) => {
    const handelDelete = (player) => {
      console.log(seletePlayer, "seletePlayer");
      const fillter = seletePlayer.filter(
        (setSeletdPlayer) => setSeletdPlayer.player_name != player.player_name,
      );
      console.log(fillter, "fillter");

      setSeletPlayer(fillter);
      setCoine(coine + player.price);
    };
   


  return (
    <div>
      {seletePlayer.length ===0 ? ( <div className="h-100 flex flex-col items-center justify-center">
          <h1 className="font-bold text-3xl">No Player selectd yet</h1>
          <h1 className="font-bold text-3xl text-gray-300 ">
            Go To Available tab select Player
          </h1>
        </div>) :
        (seletePlayer.map((seletePlayer, index) => (
        <ShowSelectPlayer
          handelDelete={handelDelete}
          key={index}
          seletePlayer={seletePlayer}
          setSeletPlayer={setSeletPlayer}
          coine={coine}
          setCoine={setCoine}
        ></ShowSelectPlayer>
      )))}
      
    </div>
  );
};

export default Select;