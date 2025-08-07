//  import React, { createContext } from 'react';
//  import Parent from './Parent';
//  import Child from "./Child";
//  import Gchild from './Gchild';
 

// //  import Count from './Count';
 
 


// // // function App() {
// // //   const [count, setCount] = useState(0)

// // //   return (
// // //     <>
// // //       <div>
// // //         <a href="https://vite.dev" target="_blank">
// // //           <img src={viteLogo} className="logo" alt="Vite logo" />
// // //         </a>
// // //         <a href="https://react.dev" target="_blank">
// // //           <img src={reactLogo} className="logo react" alt="React logo" />
// // //         </a>
// // //       </div>
// // //       <h1>Vite + React</h1>
// // //       <div className="card">
// // //         <button onClick={() => setCount((count) => count + 1)}>
// // //           count is {count}
// // //         </button>
// // //         <p>
// // //           Edit <code>src/App.jsx</code> and save to test HMR
// // //         </p>
// // //       </div>
// // //       <p className="read-the-docs">
// // //         Click on the Vite and React logos to learn more
// // //       </p>
// // //     </>
// // //   )
// // // }

// // // export default App

// // // const App = () =>{
// // //     return<h1>Hello</h1>
// // // }
// // // export default App;


// // // const App = () =>{
// // //     const h1 = React.createElement("h1",{style:{color:"green"}},"");

// // //     const p = React.createElement("p",{style:{color:"red",fontSize:"50px",marginLeft:"500px"}},"Sriram");
// // //     return(
// // //         <div>
// // //             {h1}
// // //             {p}
// // //         </div>
// // //     )
// // // };
// // // export default App;


// // // import Student from "./Student"
// // // import Training from "./Training"

// // // const App = () =>{
// // //     return(
// // //         <div>
// // //             <Student name="Chaithu"/>
// // //             <Student age ="19"/>
// // //             <Training name="java FullStack"/>
// // //             <Training name="MERN STACK"/>
// // //             <Training name = "Python full stack"/>
// // //             <Student behaviour = "KALYAN 💮"/>


// // //         </div>
// // //     )
// // // };
// // // export default App;

// // // import Manga from "./Manga"

// // // const App = () =>{
// // //     return(
// // //         <div>
// // //             <Manga name = "Title:ASUS i5 generative processor"/>
// // //             <Manga photo = "laptop1.jpeg"/>
// // //             <Manga intro = "intro:This is the recent version of i5 intel"/>
// // //             <Manga soldout ="Soldout:True"/>
// // //             <Manga price = "50K"/><b><hr></hr></b>

// // //             <Manga name = "Title:Laptop"/>
// // //             <Manga photo = "laptop1.jpeg"/>
// // //             <Manga intro = "intro:This is the recent version of i5 intel"/>
// // //             <Manga soldout ="Soldout:True"/>
// // //             <Manga price = "50K"/>
// // //         </div>
    
// // //     )
// // // }

// // // export default App;


// // import Manga from "./Manga"

// // const data1 = {
// //   name:"Mango", 
// //   price:"300$",
// //   intro:"Mango is seasonal fruit",
// //   photo:"Mango.jpeg",
// //   soldout:  "true"


// // };


// // const data2 ={
// //   name:"Lemon",
// //   price:"200$",
// //   intro:"Lemon is rich in vitamin C",
// //   photo:"lemon.jpeg",
// //   soldout:false
// // };


// // const App = () =>{
// //     return(
// //         <div>
// //             <Manga data = {data1}/>
// //             <Manga data = {data2}/>

// //         </div>
// //     )
// // }
// // export default App;


// // function App(){
// //   return(
// //     <>
// //     {<Count/>}
// //     </>
// //   );
// // };
// // export default App;

// // function App()
// // {
// //   return(
// //   <div>{<Parent name ="Sriram"/>}
// //        {<Parent age="19"/>}
// //   </div>


  
// //   );
// // }
// // export default App;


// function App() {
//   const userContext = createContext();
//   const name = "Sriram";
//   return(
//     <div>
//       <userContext.Provider value ={name}/>
//       <Parent name={name}/>
//       <Child name ={name}/>
//       <Gchild name={name}/>
//       <userContext.Provider/>
//     </div>
//   )
// }
// export default App;
import React from "react"
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Home from"./Home";
import About from "./About";
import User from "./User";
import Contact from "./Contact";
import NotFound from "./NotFound";
import NavBar from "./NavBar";

const App = () =>{
return <BrowserRouter>
<NavBar/>
<Routes>
  <Route path="/" element ={<Home/>}></Route>
  <Route path="/About" element ={<About/>}></Route>
  <Route path="/User" element ={<User/>}></Route>
  <Route path = "/Contact" element = {<Contact/>}></Route>
  <Route path="*" element = {<NotFound/>}></Route>
  {/* <Route path = "/Users" element = {<Users/>}></Route> */}

  <Route path='/user/:username' element = {<User/>}></Route>
  <Route path ='/product/:id' element = {<User/>}></Route>
  <Route path="users" element = {<Users/>}></Route>

</Routes>

</BrowserRouter>
}
export default App;