import React from 'react'
import IngredientsList from './IngredientsList'
import InstructionsList from './InstructionsList'

function RecipeInfo({ recipe }) {
    return (
        <>
            <h2 className="text-3xl font-bold mb-3 text-gray-900">
                {recipe.name}
            </h2>

            <p className="text-gray-600 text-lg mb-2">
                <span className="font-semibold">
                    Ẩm thực:
                </span> {recipe.cuisine} |
                
                <span className="font-semibold ps-1">
                     Loại món:
                </span> {recipe.mealType}
            </p>

            <p className="text-gray-600 text-lg mb-4">
                <span className="font-semibold">
                    Thời gian chuẩn bị:
                </span> 
                {recipe.prepTime}
            </p>
            
            <IngredientsList ingredients={recipe.ingredients} />
            
            <InstructionsList instructions={recipe.instructions} />
        </>
    )
}

export default RecipeInfo;
