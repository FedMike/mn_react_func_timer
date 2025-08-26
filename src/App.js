import React, {useState} from 'react';
import Timer from './Timer';

export default function App()  {
  const [isTimer, setTimer] = useState(false);

  return (
      <div className="App">
          <h1>React App</h1>
          <button onClick={() => setTimer(!isTimer)}>Toggle timer</button>
          {isTimer && <Timer/>}
      </div>
  );
}