import React from 'react'

function User(props) {
    console.log(props)
  return (
    <div>
        subhash,{props.number}
    </div>
  )
}

export default User