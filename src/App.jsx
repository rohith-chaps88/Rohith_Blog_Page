import './App.css'
import harbour from './assets/harbour.jpeg'

function App() {
  return (

    // to make text separate to buttons you use "relative" in div classname
    <div 
      className="h-screen w-screen flex items-start justify-center bg-cover bg-center bg-no-repeat pt-8 relative"
      style={{ backgroundImage: `url(${harbour})` }}
    >
      <h1 className="font-family-adresse text-7xl font-black text-white drop-shadow-lg">
        ROHITH CHAPALAMADUGU
      </h1>
      <button className='absolute top-10 right-32 px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition-colors'>
        About Me
      </button>
    </div>
  )
}

// // creating a button
// const aboutMeButton = document.createElement("button")

// // 2. Configure the button
// aboutMeButton.innerHTML = "Click Me";
// aboutMeButton.type = "button"; // Prevents default form submission
// aboutMeButton.id = "dynamicButton";

// // 3. Add Functionality   
// aboutMeButton.addEventListener("click", () => {
//   alert("button has been clicked")
// })


export default App