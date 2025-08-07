import React from 'react'

function ServingsAdjuster({ servings, onServingsChange }) {
    return (
        <div className='flex items-center justify-between mb-6 pt-4'>
            
            <div className='flex justify-center space-x-2'>
                <label htmlFor="servings" className='text-gray-700 font-semibold flex items-center'>
                    Thay đổi khẩu phần ăn: 
                </label>
                <input 
                    type="number"
                    value={servings}
                    id='servings'
                    min="1"
                    onChange={(e) => {
                        const value = parseInt(e.target.value);
                        onServingsChange(value > 0 ? value : 1);
                    }}
                    className='w-20 p-2 border border-gray-300 rounded-md text-center
                                focus:outline-none focus:ring-1 focus:ring-orange-400 text-gray-800'
                />
            </div>
        </div>
    )
}

export default ServingsAdjuster;
