import { useContext } from 'react';

import UserContext from '../context/UserContext';

export const Profile = () => {

    const context= useContext(UserContext);

 

    
  return (
  <div
    style={{
      backgroundColor: context.theme === "dark" ? "#222" : "#fff",
      color: context.theme === "dark" ? "#fff" : "#222",
      minHeight: "100vh",
      padding: "20px"
    }}
  >

<h1>Hello: {context.username}</h1>
<p>current theme: {context.theme}</p>


<button onClick={()=> context.setTheme(context.theme === "light" ? "dark" : "light") }>change Theme</button>
</div> )
}
