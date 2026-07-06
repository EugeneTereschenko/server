import React, { useState } from "react";

const ClickCounter = () => {

	const [count, setCount] = useState(0);
	
	return (
	
	<div>
		<p>You clicked {count} times </p>
		<button onClick={() => setCount((count) => count + 1)}>Click on Me</button>
	</div>
	);

};


export deafult ClickCounter;
