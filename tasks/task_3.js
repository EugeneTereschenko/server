const { useState, useEffect } = React;

const TimerApp = () => {
	const [seconds, setSeconds] = useState(0);
	const [isActive, setIsActive] = useState(false);
//The useEffect Hook is React's primary tool for handling side effects
	// 1. Logic for the ticking timer
	useEffect(() => {
		let interval = null;
		
		if (isActive) {
		interval = setInterval(() => {
		 setSeconds((prevSeconds) => prevSeconds + 1);
		}, 1000);
		} else {
		  clearInterval(interval);
		}
		// CLEANUP: Clears the interval if component unmounts
		// or before the effect runs again
	
	}, [isActive]);
	
	// 2. Logic for logging "Laps"
	// This effect demostrates reacting to state changes
	
	useEffect(() => {
		if (seconds > 0 && isActive) {
		console.log(`Lap recorded at: ${seconds}s`);
		}
	}, [isActive]);
	
	const toggle = () => setIsActive(!isActive);
	const reset = () => {
		setSeconds(0);
		setIsActive(false);
	};
	
	return (
		<div style={{ textAlign: 'center', marginTop: '50px' }}>
		    <h1>{seconds}s</h1>
		<button onClick={toggle}>
		    {isActive ? 'Pause' : 'Start'}
		</button>
		<button onClick={reset} style={{ marginLeft: '10px' }}>
		    Reset
		</button>
		</div>
	);
};


ReactDOM.createRoot(document.getElementById('timer')).render(<TimerApp />);