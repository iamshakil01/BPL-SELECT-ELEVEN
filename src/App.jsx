import { Suspense } from 'react'
import './App.css'
import AvailablePlayer from './Components/AvailablePlayer/AvailablePlayer'
import Navbar from './Components/Navbar/Navbar'
import SelectedPlayer from './Components/SelelctedPlayer/SelectedPlayer'


const playerPromise = fetch('/player.json')
  .then(res => res.json())

function App() {

  return (
    <>
      <Navbar></Navbar>
      <Suspense fallback={<span className="loading loading-spinner text-error"></span>}>
        <AvailablePlayer playerPromise={playerPromise}></AvailablePlayer>
      </Suspense>
      {/* <SelectedPlayer></SelectedPlayer> */}
    </>
  )
}

export default App
