import React from 'react'
import { Power } from 'lucide-react';
 

function Card(props) {
  return (
    <div className='parent'>
        <div className="upper">
            <Power />
            <h1>{props.name}</h1>
        </div>
        <div className="middle">
          <img src="" alt="" />
          
        </div>
    </div>
  )
}

export default Card