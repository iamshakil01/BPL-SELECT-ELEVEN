import React, { use } from 'react';
import userImg from '../../assets/user-1.png'
import groupFlag from '../../assets/Group.png'

const AvailablePlayer = ({ playerPromise }) => {
    const playerData = use(playerPromise)
    console.log(playerData)
    return (
        <div className='max-w-[1200px]  mx-auto grid md:grid-cols-3 gap-8'>

            {
                playerData.map(player => <div className="card bg-base-100 shadow-sm p-4">
                    <figure>
                        <img
                            src={player.player_image} className='w-full h-[320px] object-cover' />
                    </figure>
                    <div className="mt-4">
                        <div className='flex items-center'><img src={userImg} alt="" /><h2 className="card-title ml-2">{player.player_name}</h2></div>
                        <div className='flex justify-between border-b-1 pb-2 border-gray-200'>
                            <div className='flex mt-4 items-center'>
                                <img src={groupFlag} alt="" />
                                <h1 className='ml-4'>{player.player_country}</h1>
                            </div>

                            <button className='btn'>{player.player_role}</button>
                        </div>
                        <div className='flex justify-between font-bold mt-3'>
                            <span>Rating</span>
                            <span>{player.rating}</span>
                        </div>
                        <div className='flex justify-between'>
                            <span className='font-bold'>{player.batting_style}</span>
                            <span>{player.bowling_style}</span>
                        </div>
                        <div className="card-actions flex justify-between items-center">
                            <p>Price: {player.price}</p>
                            <button className="btn mt-4">Choose Player</button>
                        </div>
                    </div>
                </div>)
            }

        </div>
    );
};

export default AvailablePlayer;