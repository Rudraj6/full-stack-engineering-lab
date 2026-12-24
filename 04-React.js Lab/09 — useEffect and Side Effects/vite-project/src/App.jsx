// import { useEffect } from "react";
// import { useState } from "react";

//  const App = () => {

// const [name, setName] = useState("Rudra");
// const [role, setRole] = useState ("Frontend Developer")


// useEffect(()=>{
//   document.title = (`${name} | ${role}`)
//   console.log(`${name} | ${role}`)
// },[name, role]);

// const change = () => {
//   setName("Rudra")
//   setRole("Frontend Developer")
// };

//   return (

// <>
// <h2>Developer Profile Updater</h2>


// <input type="text" value={name} onChange={(Event) => setName(Event.target.value)} />
// <input type="text" value={role} onChange={(Event) => setRole(Event.target.value)} />
// <h2>name: {name}</h2>
// <p>role: {role}</p>
// <button onClick={change}>reset </button>

// </>
//   )
// }


// export default App;



import Module09Revision from "./Module09Revision";

const App = () => {
  return <Module09Revision />;
};

export default App;