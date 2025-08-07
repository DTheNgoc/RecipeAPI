const MealPlanButton = ({ mealPlanItemCount, onMealPlanClick }) => {
    return (
        <button
            onClick={onMealPlanClick}
            className="ml-4 relative p-2 bg-orange-700 hover:bg-orange-900 
                    text-white rounded-full shadow-lg transition-colors duration-200
                    transform hover:scale-105 border-b-2"
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                />
            </svg>
            {mealPlanItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {mealPlanItemCount}
                </span>
            )}
        </button>
    );
};

export default MealPlanButton;