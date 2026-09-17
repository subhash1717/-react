import React from 'react'

// Card component: displays a single photo (image + author name)
// Receives the photo data through the "props" object (props.elem)
const Card = (props) => {
    
    return (
        <div>
            {/* Clicking the card opens the photo's page in a new browser tab */}
            <a href={props.elem.url} target='_blank'>
                {/* Image container with fixed size and rounded corners */}
                <div className='h-40 w-44 overflow-hidden rounded-xl'>
                    {/* Loads the actual photo from the API */}
                    <img className='h-full w-full object-cover' src={props.elem.download_url} alt="" />
                </div>
                {/* Show the author's name below the image */}
                <h2 className='font-bold text-lg'>{props.elem.author}</h2>
            </a >
        </div>
    )
}

export default Card