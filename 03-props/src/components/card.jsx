import React from 'react'

function Card(props) {
    console.log(props.user)
  return (
    <div className="card">
        <img src={props.img} alt={props.user} />
        <h1>Hello, {props.user} You are {props.age}!</h1>
        <p>This is a simple card component.</p>
        <button className='button'>Click Me</button>
      </div>
  )
}

export default Card