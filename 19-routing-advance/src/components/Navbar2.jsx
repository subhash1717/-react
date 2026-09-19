import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar2 = () => {
  const Navigate = useNavigate();

  return (
    <div className=" py-3 px-5 bg-cyan-400">
      <button
        onClick={() => {
          Navigate("/");
        }}
        className="font-medium bg-pink-400 px-5 py-2 rounded m-2 cursor-pointer active:scale-95"
      >
        Return to Home
      </button>

      <button
        onClick={() => {
          Navigate(-1);
        }}
        className="font-medium bg-pink-400 px-5 py-2 rounded m-2 cursor-pointer active:scale-95"
      >
        Back
      </button>

      <button
        onClick={() => {
          Navigate(+1);
        }}
        className="font-medium bg-pink-400 px-5 py-2 rounded m-2 cursor-pointer active:scale-95"
      >
        Next
      </button>
    </div>
  );
};

export default Navbar2;
