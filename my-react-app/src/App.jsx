
// import React from "react";
// import "./App.css";

// function App() {
//   return (
//     <div className="website">

//       {/* TOP header */}
//       <div className="top-header">
//         <div className="contact-info">
//           <span>☎️ +213 (0) 123 456 789</span>
//           <span>✉ contact@email.com</span>
//         </div>

//         <div className="social">
//           𝐟 🅾 𝕏 💻
//         </div>
//       </div>

//       {/* Navigation bar */}
//       <nav className="navbar">
//         <h2>Root<span>.</span></h2>

//         <ul>
//           <li>HOME</li>
//           <li>ABOUT</li>
//           <li>SERVICES</li>
//           <li>BLOG</li>
//           <li>CONTACT</li>
//         </ul>
//       </nav>

//       {/* Welcome section */}
//       <section className="hero">
//         <div className="hero-content">
//           <h1>WELCOME</h1>

//           <p>
//             Lorem ipsum dolor sit amet consectetur
//             adipiscing elit maiores laborum minus molestiae
//           </p>

//           <button className="learn-btn">
//             Learn more
//           </button>

//           <button className="contact-btn">
//             Contact us
//           </button>
//         </div>
//       </section>

//       {/* Our company */}
//       <section className="company">
//         <h2>
//           Our<span> company</span>
//         </h2>

//         <div className="underline"></div>

//         <p>
//           Individualized quality care that meets the total
//           needs of the patient. Individualized quality care
//           that meets the total needs.
//         </p>
//       </section>

//     </div>
//   );
// }

// // export default App;


// import Home from "./components/Home";
// import About from "./components/About";
// import Info from "./components/Info";
// import Contact from "./components/Contactc";

// function App() {
//     return (
//         <>
//             <Contact name="9150083003" />
//             <Home />
//             <About />
//             <Info name="charlie" />
//         </>
//     );
// }

// export default App;
// import {useState} from "react";
// function App(){
//     const [count,setCount]=useState(0);
//     return(
//         <div>
//             <h1> counter:{count}</h1>
//             <button Onclick={()=>setCount(count+1)}>
//             Increment
//             </button>
//             <button onClick={()=>setCount(count-1)}>
//                 Decreament
//             </button>
//             <button onClick={()=>setCount(0)}>
//                 Reset
//             </button>
//         </div>


//     );
// }
// import React, { useState } from "react";

// function App() {
//   const [color, setColor] = useState("white");

//   return (
//     <div style={{ backgroundColor: color, padding: "50px" }}>
//       <h1>Color Changing Application</h1>
//       <button onClick={() => setColor("red")}>Red</button>
//       <button onClick={() => setColor("blue")}>Blue</button>
//       <button onClick={() => setColor("green")}>Green</button>
//       <button onClick={() => setColor("purple")}>Purple</button>
//       <button onClick={() => setColor("burgundy")}>Burgundy</button>
//       <button onClick={() => setColor("orange")}>orange</button>
//       <button onClick={() => setColor("pink")}>pink</button>
//       <button onClick={() => setColor("black")}>Black</button>
      
//     </div>
//   );
// }

// export default App;
// import { useState } from "react";

// function App() {
//   const [show, setShow] = useState(false);

//   return (
//     <div>
//       <input
//         type={show ? "text" : "password"}
//         placeholder="Enter password"
//       />
//       <button onClick={() => setShow(!show)}>
//         {show ? "Hide" : "Show"}
//       </button>
//     </div>
//   );
// }

// export default App;
// import { useState } from "react";

// function App() {
//   const [name, setName] = useState("");

//   return (
//     <div>
//       <h2>onChange Example</h2>
//       <input
//         type="text"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//         placeholder="Enter your name"
//       />
//       <h3>Hello {name}</h3>
//     </div>
//   );
// }

// export default App;
// import { useState } from "react";

// function App() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [submitted, setSubmitted] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setSubmitted(true);
//   };

//   return (
//     <>
//       <style>{`
//         * {
//           box-sizing: border-box;
//           margin: 0;
//           padding: 0;
//           font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
//         }

//         body {
//           background-color: #f3f4f6;
//           display: flex;
//           justify-content: center;
//           align-items: center;
//           min-height: 100vh;
//           padding: 1rem;
//         }

//         .form-container {
//           background: #ffffff;
//           padding: 2rem;
//           border-radius: 12px;
//           box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
//           width: 100%;
//           max-width: 400px;
//         }

//         .form-container h2 {
//           text-align: center;
//           margin-bottom: 1.5rem;
//           color: #111827;
//           font-size: 1.5rem;
//         }

//         .input-group {
//           margin-bottom: 1.1rem;
//         }

//         .input-group label {
//           display: block;
//           margin-bottom: 0.4rem;
//           font-size: 0.9rem;
//           font-weight: 500;
//           color: #374151;
//         }

//         .input-group input {
//           width: 100%;
//           padding: 0.7rem 0.9rem;
//           border: 1px solid #d1d5db;
//           border-radius: 8px;
//           font-size: 0.95rem;
//           transition: border-color 0.2s, box-shadow 0.2s;
//         }

//         .input-group input:focus {
//           outline: none;
//           border-color: #2563eb;
//           box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
//         }

//         .password-wrapper {
//           position: relative;
//           display: flex;
//           align-items: center;
//         }

//         .password-wrapper input {
//           padding-right: 4.5rem;
//         }

//         .toggle-btn {
//           position: absolute;
//           right: 0.6rem;
//           background: none;
//           border: none;
//           color: #2563eb;
//           font-size: 0.85rem;
//           font-weight: 600;
//           cursor: pointer;
//           padding: 0.3rem 0.5rem;
//         }

//         .toggle-btn:hover {
//           color: #1d4ed8;
//         }

//         .submit-btn {
//           width: 100%;
//           padding: 0.75rem;
//           background-color: #2563eb;
//           color: #ffffff;
//           border: none;
//           border-radius: 8px;
//           font-size: 1rem;
//           font-weight: 600;
//           cursor: pointer;
//           margin-top: 0.5rem;
//           transition: background-color 0.2s;
//         }

//         .submit-btn:hover {
//           background-color: #1d4ed8;
//         }

//         .success-box {
//           margin-top: 1.5rem;
//           padding: 1rem;
//           background-color: #ecfdf5;
//           border: 1px solid #a7f3d0;
//           border-radius: 8px;
//           color: #065f46;
//           font-size: 0.9rem;
//         }

//         .success-box h3 {
//           margin-bottom: 0.4rem;
//           font-size: 1rem;
//         }
//       `}</style>

//       <div className="form-container">
//         <h2>Create Account</h2>

//         <form onSubmit={handleSubmit}>
//           <div className="input-group">
//             <label>Full Name</label>
//             <input
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               placeholder="Enter your name"
//               required
//             />
//           </div>

//           <div className="input-group">
//             <label>Email Address</label>
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="Enter your email"
//               required
//             />
//           </div>

//           <div className="input-group">
//             <label>Password</label>
//             <div className="password-wrapper">
//               <input
//                 type={showPassword ? "text" : "password"}
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="Enter password"
//                 required
//               />
//               <button
//                 type="button"
//                 className="toggle-btn"
//                 onClick={() => setShowPassword(!showPassword)}
//               >
//                 {showPassword ? "Hide" : "Show"}
//               </button>
//             </div>
//           </div>

//           <button type="submit" className="submit-btn">
//             Register
//           </button>
//         </form>

//         {submitted && (
//           <div className="success-box">
//             <h3>Registration Successful!</h3>
//             <p><strong>Name:</strong> {name}</p>
//             <p><strong>Email:</strong> {email}</p>
//           </div>
//         )}
//       </div>
//     </>
//   );
// }

// export default App;

// import React,{useState,useEffect}from"react";
// import "./App.css";
// function App(){
//   const[count,setCount]=useState(0);
//   useEffect(() => {
//     document.title="Count:"+count;
//   }, [count]);
//   return(
//     <div>
//       <h2>Count: {count}</h2>
//       <button onClick={()=>setCount(count+1)}>
//         Click Me
//       </button>
//     </div>
//   );
// }
// export default App;




// import React, { useState, useEffect } from "react";
// import "./App.css";

// function App() {

//   const [products, setProducts] = useState([
//     {
//       id: 1,
//       name: "Cute Kawaii Diary",
//       price: 199,
//       stock: 10,
//       image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600"
//     },
//     {
//       id: 2,
//       name: "Pastel Gel Pen Set",
//       price: 149,
//       stock: 15,
//       image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600"
//     },
//     {
//       id: 3,
//       name: "Floral Pencil Pouch",
//       price: 249,
//       stock: 12,
//       image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
//     },
//     {
//       id: 4,
//       name: "Kawaii Sticker Pack",
//       price: 99,
//       stock: 20,
//       image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600"
//     },
//     {
//       id: 5,
//       name: "Floral Washi Tapes",
//       price: 129,
//       stock: 18,
//       image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=600"
//     },
//     {
//       id: 6,
//       name: "Mini Desk Organizer",
//       price: 299,
//       stock: 8,
//       image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600"
//     }
//   ]);

//   const [cart, setCart] = useState([]);
//   const [total, setTotal] = useState(0);

//   // Add to Cart
//   const addToCart = (product) => {

//     if (product.stock <= 0) return;

//     setProducts(prev =>
//       prev.map(item =>
//         item.id === product.id
//           ? { ...item, stock: item.stock - 1 }
//           : item
//       )
//     );

//     setCart(prev => {
//       const existing = prev.find(
//         item => item.id === product.id
//       );

//       if (existing) {
//         return prev.map(item =>
//           item.id === product.id
//             ? { ...item, quantity: item.quantity + 1 }
//             : item
//         );
//       }

//       return [...prev, { ...product, quantity: 1 }];
//     });
//   };

//   // useEffect
//   useEffect(() => {

//     const amount = cart.reduce(
//       (sum, item) =>
//         sum + item.price * item.quantity,
//       0
//     );

//     setTotal(amount);

//     document.title = `PINK BLOOM | Cart (${cart.reduce(
//       (sum, item) => sum + item.quantity, 0
//     )})`;

//   }, [cart]);

//   // Remove Cart
//   const removeFromCart = (id) => {

//     const item = cart.find(p => p.id === id);

//     if (!item) return;

//     setProducts(prev =>
//       prev.map(p =>
//         p.id === id
//           ? { ...p, stock: p.stock + item.quantity }
//           : p
//       )
//     );

//     setCart(prev =>
//       prev.filter(p => p.id !== id)
//     );
//   };

//   const cartCount = cart.reduce(
//     (sum, item) => sum + item.quantity,
//     0
//   );

//   return (
//     <div className="app">

//       {/* Navbar */}
//       <nav className="navbar">
//         <h2>PINK <span>BLOOM 🎀</span></h2>

//         <div className="nav-links">
//           <a href="#home">Home</a>
//           <a href="#products">Products</a>
//           <a href="#cart">🛍️ Cart ({cartCount})</a>
//         </div>
//       </nav>

//       {/* Hero */}
//       <section className="hero" id="home">

//         <span className="tag">
//           ✨ CUTE LITTLE COLLECTION ✨
//         </span>

//         <h1>
//           Make Your Study Time
//           <br />
//           Pretty & Creative!
//         </h1>

//         <p>
//           Discover adorable diaries, pastel pens,
//           cute stickers and beautiful stationery
//           to make every day special.
//         </p>

//         <a href="#products" className="shop-btn">
//           Shop Collection →
//         </a>

//       </section>

//       {/* Products */}
//       <main className="layout">

//         <section className="product-section" id="products">

//           <div className="heading">
//             <span>MADE WITH LOVE ♡</span>
//             <h2>Our Cute Collection</h2>
//             <p>Little things that make your day beautiful.</p>
//           </div>

//           <div className="product-grid">

//             {products.map(product => (

//               <div className="product-card" key={product.id}>

//                 <img
//                   src={product.image}
//                   alt={product.name}
//                 />

//                 <div className="details">

//                   <h3>{product.name}</h3>

//                   <h4>₹{product.price}</h4>

//                   <p className={
//                     product.stock > 0 ? "stock" : "out-stock"
//                   }>
//                     {product.stock > 0
//                       ? `Available: ${product.stock}`
//                       : "Out of Stock"}
//                   </p>

//                   <button
//                     disabled={product.stock === 0}
//                     onClick={() => addToCart(product)}
//                   >
//                     Add to Cart ♡
//                   </button>

//                 </div>
//               </div>

//             ))}

//           </div>
//         </section>

//         {/* Cart */}
//         <section className="cart-section" id="cart">

//           <h2>My Shopping Bag 🛍️</h2>

//           <p className="subtitle">
//             Your lovely selections ♡
//           </p>

//           {cart.length === 0 ? (

//             <div className="empty">
//               <h1>🎀</h1>
//               <h3>Your Bag is Empty</h3>
//               <p>Add your favourite products!</p>
//             </div>

//           ) : (

//             cart.map(item => (

//               <div className="cart-item" key={item.id}>

//                 <img src={item.image} alt={item.name} />

//                 <div className="cart-info">
//                   <h3>{item.name}</h3>
//                   <p>₹{item.price}</p>
//                   <p>Quantity: {item.quantity}</p>
//                 </div>

//                 <button
//                   className="remove"
//                   onClick={() => removeFromCart(item.id)}
//                 >
//                   Remove
//                 </button>

//               </div>

//             ))

//           )}

//           <div className="total">
//             <p>Total Amount</p>
//             <h2>₹{total.toLocaleString("en-IN")}</h2>
//             <span>Thank you for shopping! ♡</span>
//           </div>

//         </section>

//       </main>

//       {/* Footer */}
//       <footer>
//         <h2>PINK BLOOM 🎀</h2>
//         <p>Cute Things. Happy Moments. Beautiful Days.</p>
//         <p>© 2026 PINK BLOOM. All Rights Reserved.</p>
//       </footer>

//     </div>
//   );
// }

// export default App;


// import React from "react";
// import "./App.css";

// function App() {

//   const isLoggedIn = true;

//   if (isLoggedIn) {
//     return (
//       <div className="container">
//         <h2>Welcome User! 🎉</h2>
//         <p>You have successfully logged in.</p>
//         <button>Go to Home</button>
//       </div>
//     );
//   } else {
//     return (
//       <div className="container">
//         <h2>Please Login! 🔐</h2>
//         <p>You need to login to continue.</p>
//         <button>Login Now</button>
//       </div>
//     );
//   }
// }

// export default App;


// import React, { useState } from "react";
// import "./App.css";

// function App() {

//   const [marks, setMarks] = useState("");
//   const [grade, setGrade] = useState("");

//   const checkGrade = () => {

//     if (marks === "" || marks < 0 || marks > 100) {
//       setGrade("Enter valid marks!");
//     }
//     else if (marks > 95) {
//       setGrade("A Grade 🏆");
//     }
//     else if (marks > 75) {
//       setGrade("B Grade 🥇");
//     }
//     else if (marks > 50) {
//       setGrade("C Grade 👍");
//     }
//     else {
//       setGrade("D Grade ❌");
//     }
//   };

//   return (
//     <div className="container">

//       <h1>Student Grade</h1>

//       <input
//         type="number"
//         placeholder="Enter Your Marks"
//         value={marks}
//         onChange={(e) => {
//           setMarks(e.target.value);
//           setGrade("");
//         }}
//       />

//       <button onClick={checkGrade}>
//         Check Grade
//       </button>

//       {grade && <h2>{grade}</h2>}

//     </div>
//   );
// }

// export default App;





// import React, { useState } from "react";
// import "./App.css";

// function App() {

//   const [amount, setAmount] = useState("");
//   const [discount, setDiscount] = useState(null);
//   const [discountAmount, setDiscountAmount] = useState(0);
//   const [finalAmount, setFinalAmount] = useState(0);

//   const checkDiscount = () => {

//     let price = Number(amount);
//     let d = 0;

//     if (amount === "" || price < 0) {
//       setDiscount(null);
//       return;
//     }
//     else if (price >= 5000) {
//       d = 20;
//     }
//     else if (price >= 3000) {
//       d = 10;
//     }
//     else if (price >= 1000) {
//       d = 5;
//     }
//     else {
//       setDiscount("invalid");
//       return;
//     }

//     let discountValue = price * d / 100;
//     let finalValue = price - discountValue;

//     setDiscount(d);
//     setDiscountAmount(discountValue);
//     setFinalAmount(finalValue);
//   };

//   return (
//     <div className="container">

//       <h1>Discount Calculator</h1>

//       <p>Enter Your Purchase Amount</p>

//       <input
//         type="number"
//         placeholder="Enter Amount"
//         value={amount}
//         onChange={(e) => {
//           setAmount(e.target.value);
//           setDiscount(null);
//         }}
//       />

//       <button onClick={checkDiscount}>
//         Calculate Discount
//       </button>

//       {discount !== null && (
//         <div className="result-box">

//           {discount === "invalid" ? (

//             <h2 className="invalid">
//               Discount Not Valid!
//             </h2>

//           ) : (

//             <>
//               <p>Purchase Amount</p>
//               <h2>₹{Number(amount).toFixed(2)}</h2>

//               <p>Discount Percentage</p>
//               <h2>{discount}%</h2>

//               <p>Discount Amount</p>
//               <h2>₹{discountAmount.toFixed(2)}</h2>

//               <div className="final-box">
//                 <p>Final Amount</p>
//                 <h2>₹{finalAmount.toFixed(2)}</h2>
//               </div>
//             </>

//           )}

//         </div>
//       )}

//     </div>
//   );
// }

// export default App;



// import React, { useState } from "react";
// import "./App.css";

// function App() {

//   const [password, setPassword] = useState("");
//   const [show, setShow] = useState(false);

//   const checks = [
//     { name: "At least 8 characters", test: password.length >= 8 },
//     { name: "Uppercase letter (A-Z)", test: /[A-Z]/.test(password) },
//     { name: "Lowercase letter (a-z)", test: /[a-z]/.test(password) },
//     { name: "Number (0-9)", test: /[0-9]/.test(password) },
//     { name: "Special character (@#$!)", test: /[^A-Za-z0-9]/.test(password) }
//   ];

//   const score = checks.filter(item => item.test).length;

//   let strength = "";
//   let color = "";

//   if (password.length === 0) {
//     strength = "";
//   }
//   else if (score <= 2) {
//     strength = "Weak";
//     color = "weak";
//   }
//   else if (score <= 4) {
//     strength = "Medium";
//     color = "medium";
//   }
//   else {
//     strength = "Strong";
//     color = "strong";
//   }

//   return (
//     <div className="container">

//       <h1>Password Checker</h1>

//       <p>Check Your Password Strength</p>

//       <div className="input-box">
//         <input
//           type={show ? "text" : "password"}
//           placeholder="Enter Your Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         <span onClick={() => setShow(!show)}>
//           {show ? "Hide" : "Show"}
//         </span>
//       </div>

//       {password.length > 0 && (
//         <div className="result-box">

//           <p>Password Strength</p>

//           <h2 className={color}>
//             {strength}
//           </h2>

//           <div className="progress">
//             <div
//               className={`progress-bar ${color}`}
//               style={{ width: `${score * 20}%` }}
//             ></div>
//           </div>

//           <h3>Password Requirements</h3>

//           {checks.map((item, index) => (
//             <div className="check-item" key={index}>
//               <span className={item.test ? "valid" : "invalid"}>
//                 {item.test ? "✓" : "✕"}
//               </span>

//               <p>{item.name}</p>
//             </div>
//           ))}

//         </div>
//       )}

//     </div>
//   );
// }

// export default App;
         

// import React from "react";
// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Link
// } from "react-router-dom";

// import "./App.css";

// function Home() {
//   return (
//     <div className="page">
//       <h1>Welcome to Home Page</h1>
//       <p>This is Home Page</p>
//     </div>
//   );
// }

// function About() {
//   return (
//     <div className="page">
//       <h1>About Us</h1>
//       <p>Welcome to About Page</p>
//     </div>
//   );
// }

// function Contact() {
//   return (
//     <div className="page">
//       <h1>Contact Us</h1>
//       <p>Welcome to Contact Page</p>
//     </div>
//   );
// }

// function Login() {
//   return (
//     <div className="page">
//       <h1>Login Page</h1>

//       <input type="text" placeholder="Username" />
//       <input type="password" placeholder="Password" />

//       <button>Login</button>
//     </div>
//   );
// }

// function App() {
//   return (
//     <BrowserRouter>

//       <nav className="navbar">
//         <h2>My Website</h2>

//         <div className="links">
//           <Link to="/">Home</Link>
//           <Link to="/about">About</Link>
//           <Link to="/contact">Contact</Link>
//           <Link to="/login">Login</Link>
//         </div>
//       </nav>

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route path="/login" element={<Login />} />
//       </Routes>

//     </BrowserRouter>
//   );
// }

// export default App;


const products = [
  {
    id: 1,
    name: "Men's T-Shirt",
    price: 599,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
  },
  {
    id: 2,
    name: "Women's Handbag",
    price: 1499,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
  },
  {
    id: 3,
    name: "Running Shoes",
    price: 2499,
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
  },
  {
    id: 4,
    name: "Laptop",
    price: 45999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
  },
  {
    id: 5,
    name: "Smartphone",
    price: 18999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500"
  },
  {
    id: 6,
    name: "Luxury Watch",
    price: 2999,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500"
  },
  {
    id: 7,
    name: "Bluetooth Speaker",
    price: 1299,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500"
  },
  {
    id: 8,
    name: "Digital Camera",
    price: 25999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
  },
  {
    id: 9,
    name: "Sunglasses",
    price: 899,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
  },
  {
    id: 10,
    name: "Perfume",
    price: 1199,
    category: "Beauty",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500"
  },
  {
    id: 11,
    name: "Travel Backpack",
    price: 1599,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
  },
  {
    id: 12,
    name: "Gaming Keyboard",
    price: 1999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500"
  }
];