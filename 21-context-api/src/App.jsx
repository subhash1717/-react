import React from "react";
import Navbar from "./components/Navbar.jsx";
import { useState } from "react";

const App = () => {
  const [theme, setTheme] = useState("light");

  return (
    <div>
      <Navbar theme={theme}>
        <h1>This is navBar</h1>
      </Navbar>
    </div>
  );
};

export default App;
