import './App.css'
import harbour from './assets/harbour.jpeg'
import Modal from './Components/Modal/Modal.jsx'

function App() {
  return (

    // to make text separate to buttons you use "relative" in div classname
    <div 
      className="h-screen w-screen flex items-start justify-center bg-cover bg-center bg-no-repeat pt-8 relative"
      style={{ backgroundImage: 'white' }}
    >
      <h1 className="font-family-adresse text-6xl font-black text-black drop-shadow-lg">
        ROHITH CHAPALAMADUGU
      </h1>
      <div className="absolute bottom-10 left-10">
        <Modal />
      </div>
    </div>
  )
}




export default App
