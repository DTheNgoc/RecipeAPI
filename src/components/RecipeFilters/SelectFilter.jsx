import React from 'react'

function SelectFilter({ name, value, options, placeholder, onChange }) {
    return (
        <select
            name={name}
            value={value}
            onChange={(e) => onChange(name, e.target.value)}
            className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 
            focus:ring-orange-400 text-gray-800 w-full sm:w-auto"
        >
            <option value="">
                {placeholder}
            </option>
            {options.map((option) => (
                <option
                    key={option}
                    value={option}
                >
                    {option}
                </option>
            ))}
        </select>
    )
}

export default SelectFilter
