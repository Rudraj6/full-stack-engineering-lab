
// import React, { useState } from "react";

// const App = () => {
//   // Store all form fields in one object
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: ""
//   });

//   // Store the registration success message
//   const [message, setMessage] = useState("");

//   // Reusable handler for all input fields
//   const handleChange = (event) => {
//     const { name, value } = event.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value
//     }));

//     // Clear old message when user edits the form
//     setMessage("");
//   };

//   // Handle form submission
//   const handleSubmit = (event) => {
//     event.preventDefault();

//     // Validate all fields
//     if (!formData.name || !formData.email || !formData.password) {
//       setMessage("Please fill in all fields.");
//       return;
//     }

//     setMessage("Registration successful!");
//   };

//   // Reset all fields
//   const handleReset = () => {
//     setFormData({
//       name: "",
//       email: "",
//       password: ""
//     });

//     setMessage("");
//   };

//   return (
//     <>
//       <h1>Developer Registration</h1>

//       <form onSubmit={handleSubmit}>
//         {/* Name Input */}
//         <div>
//           <label htmlFor="name">Name:</label>
//           <input
//             id="name"
//             type="text"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             placeholder="Enter your name"
//           />
//         </div>

//         {/* Email Input */}
//         <div>
//           <label htmlFor="email">Email:</label>
//           <input
//             id="email"
//             type="email"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             placeholder="Enter your email"
//           />
//         </div>

//         {/* Password Input */}
//         <div>
//           <label htmlFor="password">Password:</label>
//           <input
//             id="password"
//             type="password"
//             name="password"
//             value={formData.password}
//             onChange={handleChange}
//             placeholder="Enter your password"
//           />
//         </div>

//         <button type="submit">Register</button>

//         <button type="button" onClick={handleReset}>
//           Reset
//         </button>
//       </form>

//       {/* Registration Message */}
//       {message && <p>{message}</p>}

//       {/* Form Preview */}
//       <h2>Registration Preview</h2>

//       <p>Name: {formData.name}</p>
//       <p>Email: {formData.email}</p>
//     </>
//   );
// };

// export default App;



import Module08Revision from "./Module08Revision";

const App = () => <Module08Revision />;

export default App;