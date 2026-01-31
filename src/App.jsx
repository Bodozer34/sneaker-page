import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Navbar from "./components/Navbar";
import ImageContainer from "./components/ImageContainer";
import Content from "./components/Content";

function App() {
  return (
    <div className="flex justify-center items-center">
      <div className=" w-230 text-white ">
        <Navbar />
        <div className="flex flex-col">
          {/* <ImageContainer /> */}
          <Content />
        </div>
      </div>
    </div>
  );
}

export default App;
