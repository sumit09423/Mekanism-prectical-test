import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {

  const [Duration, setDuration] = useState([]);
  const [progress, setProgress] = useState(0); // State for the progress value
  const [Disable, setDisable] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false); // State to control animation
  const [isDisabled, setIsDisabled] = useState(false);

  const toggleDisabled = () => {
    setIsDisabled(!isDisabled);
    setTimeout(() => { setIsDisabled(false) }, Duration * 1000);
  };

  useEffect(() => {
    if (isAnimating && Duration > 0) {
      let currentProgress = 0;
      const duration = Duration * 1000; // Convert seconds to milliseconds
      const interval = 20; 
      const increment = (100 / duration) * interval; 

      const timer = setInterval(() => {
        currentProgress += increment;
        if (currentProgress >= 100) {
          clearInterval(timer);
          setProgress(100);
          setIsAnimating(false);
        } else {
          setProgress(currentProgress);
        }
      }, interval);

      return () => clearInterval(timer);
    }
  }, [isAnimating, Duration]);

  const handleButtonClick = () => {
    if (!isAnimating) {
      setProgress(0); 
      setIsAnimating(true); 
    }
  };


  const handleStartButton = () => {
    // Validate input
    if (!Duration || Duration <= 0) {
      alert("Please enter a valid number of seconds (greater than 0)");
      return;
    }

    // Is Disable is true 
    setDisable(true);
    toggleDisabled();
    handleButtonClick();

    // Time Assign this we need to take form the input in the seconds 
    setTimeout(() => { 
      setDisable(false);
      setProgress(0); // Reset progress when done
    }, Duration * 1000);

    // Console Log for the button Debug
    console.log("Button Is Disabled")
  }



  return (
    <>
      <div className='flex flex-col items-center justify-center min-h-screen gap-5'>

        {/* Input with Button  */}

        <div>
          <div className='flex flex-row items-center justify-center gap-4'>
            <input value={Duration} disabled={isDisabled} onChange={e => setDuration(e.target.value)} type="number" min="1" id="second_input" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-50 p-2.5" placeholder="Input Seconds" required />
            <button type="button" disabled={Disable} onClick={() => handleStartButton()} className={`py-2 px-4  rounded ${Disable ? 'bg-gray-300 text-gray-700 cursor-not-allowed' : 'bg-blue-500 text-white cursor-pointer'
              }`}>
              {Disable ? 'Please wait...' : 'Click me!'}
            </button>
          </div>
        </div>

        {/* Progress Bar  */}

        <div className="w-80">
          <div className='bg-gray-200 w-full h-8 rounded-full overflow-hidden'>
            <div 
              className='bg-blue-500 h-full transition-all duration-100 ease-linear flex items-center justify-center text-white font-semibold'
              style={{ width: `${progress}%` }}
            >
              {progress > 0 && `${Math.round(progress)}%`}
            </div>
          </div>
        </div>

      </div>
    </>
  )
}

export default App
