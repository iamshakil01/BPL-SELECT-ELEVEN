import React from 'react';
import SelelctCard from '../SelectCard/SelelctCard';

const SelectedPlayer = ({ purchasedPlayer, removePlayer }) => {
    console.log(purchasedPlayer)
    return (
        <div className='max-w-[1200px] mx-auto'>
          {
            purchasedPlayer.map(player=><SelelctCard removePlayer={removePlayer} player={player}></SelelctCard>)
          }
        </div>
    );
};

export default SelectedPlayer;