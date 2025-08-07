import React from 'react'

function InstructionsList({ instructions }) {
    return (
        <div className='mb-6'>
            <h3 className='font-semibold text-xl text-gray-800 mb-2'>
                Hướng dẫn:
            </h3>
            <ol className='list-decimal list-inside text-gray-700'>
                {instructions.map((instruction, index) => (
                    <li key={index} className='mb-1'>
                        {instruction}
                    </li>
                ))}
            </ol>
        </div>
    )
}

export default InstructionsList;
