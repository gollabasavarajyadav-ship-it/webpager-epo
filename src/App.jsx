import React from "react";
import Home from "./components/Home";
import Project from "./components/Project";
import About from "./components/about";
import Contect from "./components/contect";
import "./App.css";

const App = () => {
  const disply = () => {
    return "Hello, world!"
  };
  const result = disply();
  const today = new Date().getFullYear();

  return <div>
    <h1>{result}</h1>
    <p>- {today}</p>
    <p>- {today}</p>
    <h1>{result}</h1>
  </div>
};

/*
const App = () =>{
  let Name = "Basavaraj";
  let Age = 45;
    return (
      <div>
      <h2>Hello, {Name}</h2>
      <p>You are {Age} Year's Old</p>
    </div>
    */
    
        /* <div>
          <Home />
          <Project />
          <About />
          <Contect />

        </div> 
    )
}
*/
export default App;