import React from "react";
// making event listener
// const App = () => {
//   const clickBtn = () => {
//     console.log("button is clicked");
//   };

//   function mouseEnter() {
//     console.log("mouse is enter");
//   }

//   return (
//     <div>
//       <button onMouseEnter={mouseEnter} onClick={clickBtn}>
//         {" "}
//         <h1>ClickButton</h1>
//       </button>
//       <br />
//       <br />

//         <button
//           onClick={function () {
//             console.log("inside fn button is clicked");
//           }}
//         ><h1>Button</h1></button>

//     </div>
//   );
// };

//knowin event listener
// const App = () => {
//   return (
//     <div>
//       <input
//         onChange={(event) => {
//           console.log(event.target.value);
//         }}
//         type="text"
//         placeholder="enter text"
//       />
//     </div>
//   );
// };

//passing and reciving the value (calling the function)
// const App = () => {
//   function inputChanging(val) {
//     console.log(val);
//   }


//   return (
//     <div>
//       <input
//         onChange={function (e) {
//           inputChanging(e.target.value);
//         }}
//         type="text"
//         placeholder="enter text"
//       />
//     </div>
//   );
// };


//some mouse event and some event properties
// const App = () => {

//   return (
//     <div>
//       <div onMouseMove={(event)=>{
//         console.log(event.clientY);
//       }}


//       className="box">
//         hello
//       </div>
//     </div>
//   )
// }

//some another event listeners
const App = () => {

  const pageScrolling = (val)=>{
    console.log(val)
  }

  return (
    <div onWheel={(e)=>{
      pageScrolling(e.deltaY)
    }}>
     <div className="page1">
      <div className="child"><button onClick={()=>{
        console.log('btn is clicked')
      }}>Hello</button></div>
     </div>
     <div className="page2"></div>
     <div className="page3"></div>
    </div>
  )
}

export default App


