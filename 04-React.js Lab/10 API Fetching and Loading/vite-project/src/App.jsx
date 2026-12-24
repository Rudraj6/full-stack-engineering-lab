
// import { useEffect, useState } from "react";

// const App = () => {
//   const [posts, setPosts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/posts")
//       .then((res) => {
//         if (!res.ok) {
//           throw new Error("Something went wrong");
//         }

//         return res.json();
//       })
//       .then((data) => {
//         setPosts(data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         setError(err.message);
//         setLoading(false);
//       });
//   }, []);

//   return (
//     <>
//       <h1>Developer Posts Dashboard</h1>

//       {loading ? (
//         <p>Loading posts...</p>
//       ) : error ? (
//         <p>Error: {error}</p>
//       ) : (
//         <>
//           <h2>Total Posts: {posts.length}</h2>

//           {posts.map((post) => (
//             <div key={post.id}>
//               <h3>{post.title}</h3>
//               <p>{post.body}</p>
//             </div>
//           ))}
//         </>
//       )}
//     </>
//   );
// };

// export default App;



import Module10Revision from "./Module10Revision";

const App = () => {
  return <Module10Revision />;
};

export default App;