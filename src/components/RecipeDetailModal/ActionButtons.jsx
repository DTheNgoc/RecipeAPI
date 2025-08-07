import React from 'react'

function ActionButtons({ onAdd }) {
    return (
        <div className='flex flex-col sm:flex-row gap-4'>
            <button
                onClick={onAdd}
                className='bg-orange-600 flex-1 hover:bg-orange-700
                            text-white py-3 px-6 rounded-md text-md lg:text-lg font-semibold
                            transition-colors duration-300 shadow-lg hover:shadow-xl'
            >
                Thêm vào Kế hoạch bữa ăn
            </button>
        </div>
    )
}

export default ActionButtons;
