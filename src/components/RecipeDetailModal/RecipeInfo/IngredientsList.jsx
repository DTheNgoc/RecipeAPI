import React from 'react'

function IngredientsList({ ingredients }) {
    return (
        <div className='mb-4'>
            <h3 className='font-semibold text-xl mb-2 text-gray-800'>
                Nguyên liệu:
            </h3>
            <ul className='grid xl:grid-cols-2 lg:grid-cols-2 md:grid-cols-2 gap-2 list-disc list-inside text-gray-700'>
                {ingredients.map((ingredient, index) => (
                    <li key={index}>
                        {ingredient}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default IngredientsList;
