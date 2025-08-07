import React from 'react'

function ClearFiltersButton({ onClick }) {
    return (
        <button
            onClick={onClick}
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 px-4 rounded-md transition-colors
            duration-300 shadow-sm hover:shadow-md w-full md:w-auto"
        >
            Xóa bộ lọc
        </button>
    )
}

export default ClearFiltersButton
