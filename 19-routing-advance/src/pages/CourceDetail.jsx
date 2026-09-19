import React from 'react'
import { useParams } from 'react-router-dom'

const CourceDetail = () => {
    const params = useParams()
    console.log(params)
  return (
    <div>
        <h1>{params.courceId}CourceDetail</h1>
    </div>
  )
}

export default CourceDetail