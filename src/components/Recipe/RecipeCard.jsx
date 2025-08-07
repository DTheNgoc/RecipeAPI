import React from 'react'

function RecipeCard({ recipe, onClick }) {
    return (
        <div
            className='bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition-shadow 
                        duration-300 cursor-pointer flex flex-col font-inter'
            onClick={() => onClick(recipe)}
            title={recipe.name}
        >
            <div className='relative h-48 overflow-hidden'>
                <img
                    src={recipe.image}
                    alt={recipe.name}
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://placehold.co/400x250/CCCCCC/000000?text=No+Image';
                    }}
                    className='w-full h-full object-cover rounded-t-lg cursor-pointer'
                />
                <div className="absolute bottom-4 left-4">
                    {recipe.dietaryTags && recipe.dietaryTags.slice(0, 2).map(tag => (
                        <span key={tag} className="bg-gray-300 text-black text-xs font-semibold border border-orange-50 px-3 py-1 rounded-full mr-2">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
            <div className='p-4 flex flex-col flex-grow'>
                <h3 className="text-xl font-semibold mb-2 text-gray-900 line-clamp-2">
                    {recipe.name}
                </h3>
                <p className="text-gray-600 text-sm mb-1">
                    Ẩm thực: {recipe.cuisine} | Loại món: {recipe.mealType}
                </p>
                <p className="text-gray-700 text-sm mb-3 line-clamp-3 flex-grow">
                    {recipe.description}
                </p>
                <p className="text-orange-700 font-bold text-lg mb-4">
                    Thời gian: {recipe.prepTime} | Khẩu phần: {recipe.servings}
                </p>
                <button
                    onClick={(e) => { e.stopPropagation(); onClick(recipe); }}
                    className="bg-orange-500 hover:bg-orange-600 text-white py-2 px-4 rounded-md transition-colors 
                    duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
                >
                    Xem công thức
                </button>
            </div>
        </div>
    )
}

export default RecipeCard
