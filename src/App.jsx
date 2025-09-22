import { Suspense, useState } from 'react'
import './App.css'
import { ToastContainer } from 'react-toastify';
import AvailablePlayer from './Components/AvailablePlayer/AvailablePlayer'
import Navbar from './Components/Navbar/Navbar'
import SelectedPlayer from './Components/SelelctedPlayer/SelectedPlayer'


const playerPromise = fetch('/player.json')
  .then(res => res.json())

function App() {
  const [toggle, setToggle] = useState(true)
  const [availableBalance, setAvailableBalance] = useState(600000000)
  const [purchasedPlayer, setPurchasedPlayer] = useState([])

  const removePlayer = (p) => {
    const filteredData = purchasedPlayer.filter(ply => ply.id !== p.id)

    setPurchasedPlayer(filteredData)
    setAvailableBalance(availableBalance + parseInt(p.price.split("BDT").join("").split(",").join("")))
  }


  return (
    <>
      <Navbar availableBalance={availableBalance}></Navbar>

      <div className='max-w-[1200px] mx-auto flex justify-between items-center'>
        <h1 className='font-bold text-2xl'>
          {toggle === true ? 'Available Players' : `Selected Players (${purchasedPlayer.length}/6)`}
        </h1>

        <div>
          <button onClick={() => setToggle(true)} className={`py-3 px-4 border-1 border-gray-400 rounded-l-2xl ${toggle === true ? 'bg-[#e7fe29]' : ""} font-bold border-r-0`}>Available</button>
          <button onClick={() => setToggle(false)} className={`py-3 px-4 border-1 border-gray-400 rounded-r-2xl border-l-0 ${toggle === false ? 'bg-[#e7fe29]' : ""} font-bold`}>Selected <span>({purchasedPlayer.length})</span></button>
        </div>
      </div>

      {
        toggle === true ? <Suspense fallback={<span className="loading loading-spinner text-error items-center mx-auto"></span>}>
          <AvailablePlayer purchasedPlayer={purchasedPlayer} setPurchasedPlayer={setPurchasedPlayer} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} playerPromise={playerPromise}></AvailablePlayer>
        </Suspense> : <SelectedPlayer removePlayer={removePlayer} purchasedPlayer={purchasedPlayer}></SelectedPlayer>
      }
     <ToastContainer />
    </>
  )
}

export default App
