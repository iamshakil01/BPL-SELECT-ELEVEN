import React from 'react';

const SelelctCard = ({ player, removePlayer }) => {

    const handleRemove = () => {
        removePlayer(player)
    }

    return (
        <div className='border-2 border-gray-300 rounded-xl mt-5 p-3 flex justify-between items-center'>
            <div className='flex items-center'>
                <img className='w-12 h-10 rounded-xl' src={player.player_image} alt="" />
                <div className='ml-2'>
                    <h1>{player.player_name}</h1>
                    <p className='text-xs'>{player.player_role}</p>
                </div>
            </div>
            <div onClick={handleRemove}>
                <img src="https://i.ibb.co.com/Mkf5fdZf/Frame-48.png" alt="" />
            </div>
        </div>
    );
};

export default SelelctCard;