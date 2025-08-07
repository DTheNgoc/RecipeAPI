import React, { useState } from 'react'
import RecipeImage from './RecipeImage';
import RecipeInfo from './RecipeInfo/RecipeInfo';
import ServingsAdjuster from './ServingsAdjuster';
import ActionButtons from './ActionButtons';

function RecipeDetailModal({ recipe, onClose, onAddToMealPlan }) {
    const [servings, setServings] = useState(parseInt(recipe.servings.split(' ')[0]) || 1);

    return (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 font-inter p-4 mb-3">
            <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-6xl max-h-[95vh] overflow-y-auto relative flex flex-col md:flex-row">

                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-4xl font-bold"
                >
                    &times;
                </button>

                <RecipeImage recipe={recipe} />

                <div className="md:w-2/3 p-4 md:pl-8">
                    <RecipeInfo recipe={recipe} />

                    <div className='flex flex-col lg:flex-row justify-between items-center border-t'>
                        <ServingsAdjuster
                            servings={servings}
                            onServingsChange={setServings}
                            defaultServings={recipe.servings}
                        />

                        <ActionButtons
                            onAdd={() => { onAddToMealPlan(recipe, servings); onClose(); }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RecipeDetailModal;
