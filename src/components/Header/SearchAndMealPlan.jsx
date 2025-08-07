import React from 'react';
import SearchInput from './SearchInput';
import MealPlanButton from './MealPlanButton';

const SeacrhAndMealPlan = ({ searchTerm, onSearchChange, onClearSearchTerm, mealPlanItemCount, onMealPlanClick }) => {
    return(
        <div className="flex items-center w-full md:w-auto mt-4 md:mt-0">
            <SearchInput
                searchTerm={searchTerm}
                onSearchChange={onSearchChange}
                onClearSearchTerm={onClearSearchTerm}
            />
            <MealPlanButton
                mealPlanItemCount={mealPlanItemCount}
                onMealPlanClick={onMealPlanClick}
            />
        </div>
    );    
};

export default SeacrhAndMealPlan;