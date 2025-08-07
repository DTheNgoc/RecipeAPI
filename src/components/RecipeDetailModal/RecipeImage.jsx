import React from 'react'

function RecipeImage({ recipe }) {
    return (
        <div className='md:w-1/3 flex justify-center items-center p-4'>
            <img
                src={recipe.image}
                alt={recipe.name}
                onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/300x300/CCCCCC/333333?text=No+Image';
                }}
                className='w-full h-auto max-h-80 object-contain rounded-lg border border-gray-200'
            />
        </div>
    )
}

export default RecipeImage;
