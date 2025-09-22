import React, { useState } from 'react';
import userImg from '../../assets/user-1.png'
import groupFlag from '../../assets/Group.png'
import { toast } from 'react-toastify';

const PlayerCards = ({ player, setAvailableBalance, availableBalance, setPurchasedPlayer, purchasedPlayer }) => {
    const [IsSelected, setIsSelected] = useState(false)

    const handleSelected = (playerData) => {
        const playerPrice = parseInt(playerData.price.split("BDT").join("").split(",").join(""))

        if (availableBalance < playerPrice) {
            toast('Not Enough Coins')
            return
        }
        if (purchasedPlayer === 6) {
            toast('6 Players Already Selected')
            return
        }
        setIsSelected(true)
        setAvailableBalance(availableBalance - playerPrice)

        setPurchasedPlayer([...purchasedPlayer, playerData])
    }

    return (
        <div className="card bg-base-100 shadow-sm p-4">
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
                    <button disabled={IsSelected} onClick={() => { handleSelected(player) }} className="btn mt-4">{IsSelected === true ? 'Selected' : 'Choose Player'}</button>
                </div>
            </div>
        </div>)
};

export default PlayerCards;