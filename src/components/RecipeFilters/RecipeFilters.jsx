import React from 'react'
import SelectFilter from './SelectFilter';
import ClearFiltersButton from './ClearFiltersButton';

function RecipeFilters({ filters, onFilterChange, onClearFilters, allRecipes }) {
    const cuisines = [...new Set(allRecipes.map(recipe => recipe.cuisine))];
    const mealTypes = [...new Set(allRecipes.map(recipe => recipe.mealType))];
    const prepTimes = [...new Set(allRecipes.map(recipe => recipe.prepTime))].sort();
    const dietaryTags = [...new Set(allRecipes.flatMap(recipe => recipe.dietaryTags || []))].sort();

    return (
        <div className="bg-white p-4 rounded-lg shadow-md flex flex-col 
                        lg:flex-row items-center justify-between gap-4 mt-6"
        >
            <h3 className="text-lg font-semibold text-gray-800 md:text-center">Lọc công thức:</h3>

            <div className="flex flex-col md:flex-row sm:flex-col sm:flex-cols-2 gap-4 w-full md:w-auto">
                <SelectFilter
                    name="cuisine"
                    value={filters.cuisine}
                    options={cuisines}
                    onChange={onFilterChange}
                    placeholder="Tất cả ẩm thực"
                />
                <SelectFilter
                    name="mealType"
                    value={filters.mealType}
                    options={mealTypes}
                    onChange={onFilterChange}
                    placeholder="Tất cả loại món"
                />
                <SelectFilter
                    name="prepTime"
                    value={filters.prepTime}
                    options={prepTimes}
                    onChange={onFilterChange}
                    placeholder="Tất cả thời gian"
                />
                <SelectFilter
                    name="dietaryTag"
                    value={filters.dietaryTag}
                    options={dietaryTags}
                    onChange={onFilterChange}
                    placeholder="Tất cả chế độ ăn"
                />
            </div>
            
            <ClearFiltersButton onClick={onClearFilters} />
        </div>
    )
}

export default RecipeFilters
