import React, { useState } from "react";
//two way binding is use in "input"

const App = () => {
  const [title, setTitle] = useState("");

  const formHandler = (e) => {
    e.preventDefault();
    console.log("fom submitted by", title);
    setTitle('')
  };

  return (
    <div>
      <form
        onSubmit={(e) => {
          formHandler(e);
        }}
      >
        <input
          onChange={(e) => {
            setTitle(e.target.value); //two way binding
          }}
          type="text"
          placeholder="enter the text"
          value={title}
        />
        <button>Submit</button>
      </form>
    </div>
  );
};

export default App;
