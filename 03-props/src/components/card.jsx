import React from 'react'

function Card(props) { // props is an object that contains all the properties passed to the component
    console.log(props.user)
  return (
    <div className="card">
        <img src={props.img} alt={props.user} /> // props.img is the image source passed to the component
        <h1>Hello, {props.user} You are {props.age}!</h1> // props.user and props.age are the properties passed to the component
        <p>This is a simple card component.</p>
        <button className='button'>Click Me</button>
      </div>
  )
}

export default Card