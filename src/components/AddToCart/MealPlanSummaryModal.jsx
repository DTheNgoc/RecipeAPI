import React from 'react'

function MealPlanSummaryModal ({ mealPlan, recipesData, onClose, onRemoveFromMealPlan, onProceedToIngredientOrder }) {
  const calculateTotalIngredients = () => {
    let allIngredients = {};
    mealPlan.forEach(planItem => {
      const recipe = recipesData.find(r => r.id === planItem.recipeId);
      if (recipe) {
        // This is a simplified aggregation. For real app, you'd need to parse and combine quantities.
        // For now, just count unique ingredient names
        recipe.ingredients.forEach(ingredient => {
          const baseIngredient = ingredient.split(':')[0].trim().toLowerCase(); // "Xương bò: 1kg" -> "xương bò"
          allIngredients[baseIngredient] = true; // Mark as present
        });
      }
    });
    return Object.keys(allIngredients).length; // Return count of unique ingredients
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 font-inter">
      <div className="bg-white p-8 rounded-lg shadow-2xl w-11/12 max-w-2xl max-h-[90vh] overflow-y-auto relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-2xl font-bold"
        >
          &times;
        </button>
        <h2 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-3">Kế hoạch bữa ăn của bạn</h2>
        {mealPlan.length === 0 ? (
          <p className="text-center text-gray-600 text-lg">Kế hoạch bữa ăn trống.</p>
        ) : (
          <>
            <div className="space-y-4 mb-6">
              {mealPlan.map((planItem, index) => {
                const recipe = recipesData.find(r => r.id === planItem.recipeId);
                if (!recipe) return null;
                return (
                  <div key={planItem.id || index} className="flex items-center justify-between border-b pb-4 last:border-b-0">
                    <div className="flex items-center">
                      <img src={recipe.image} alt={recipe.name} className="w-16 h-16 object-cover rounded-md mr-4" />
                      <div>
                        <h3 className="font-semibold text-gray-900">{recipe.name}</h3>
                        <p className="text-gray-600 text-sm">Khẩu phần: {planItem.servings} người</p>
                        <p className="text-orange-700 font-medium">Thời gian: {recipe.prepTime}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => onRemoveFromMealPlan(planItem.id || index)}
                      className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-md transition-colors duration-300 shadow-sm"
                    >
                      Xóa
                    </button>
                  </div>
                );
              })}
            </div>
            <div className="text-right text-xl md:text-2xl font-bold text-gray-900 pt-4 border-t">
              Tổng số nguyên liệu ước tính: {calculateTotalIngredients()} loại
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => onProceedToIngredientOrder(calculateTotalIngredients())} // Pass estimated ingredient count
                className="bg-orange-600 hover:bg-orange-700 text-white py-3 px-6 rounded-md text-lg font-semibold transition-colors duration-300 shadow-lg hover:shadow-xl"
              >
                Đặt mua nguyên liệu
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MealPlanSummaryModal
