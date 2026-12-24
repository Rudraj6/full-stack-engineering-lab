// import { useRef, useState } from "react"


//  const App = () => {

 
//   const [count, setCount] = useState(0);

//   const Increse = () =>{
//     setCount(count +1);
//   };

//   const inputRef = useRef(null);


//   const clickCount = useRef(0);

//   const handleClick = () =>{

//       clickCount.current = clickCount.current +1;


//       console.log(`button Clicked: ${clickCount.current}`);

//   }


//   const focusInput = () =>{
//     inputRef.current.focus();
//   }

//   return (

// <>

// <h1>Hello</h1>

// <input ref={inputRef} type="text" placeholder="Enter your name"/>

// <button onClick={focusInput}>Focus input</button> <br />
// <button onClick={handleClick}> Increse</button> <br />

// <button onClick={Increse}>Count:- {count}</button>


// </>


//   )
// }


// export default App;



import Module12Revision from "./Module12Revision";

const App = () => <Module12Revision />;

export default App;