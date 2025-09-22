import React, { use } from 'react';
import PlayerCards from '../PlayerCards/PlayerCards';

const AvailablePlayer = ({ playerPromise, setAvailableBalance, availableBalance, setPurchasedPlayer, purchasedPlayer }) => {
    const playerData = use(playerPromise)
    console.log(playerData)
    return (
        <div className='max-w-[1200px]  mx-auto grid md:grid-cols-3 gap-8'>

            {
                playerData.map(player => <PlayerCards purchasedPlayer={purchasedPlayer} setPurchasedPlayer={setPurchasedPlayer} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} player={player}></PlayerCards>)
            }

        </div>
    );
};

export default AvailablePlayer;