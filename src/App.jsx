import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header/Header';
import HeroSlider from './components/HeroSlider/HeroSlider';
import dummyRecipesAPIResponse from './data/recipeAPI/dummyRecipesAPIResponse';
import RecipeList from './components/Recipe/RecipeList';
import RecipeFilters from './components/RecipeFilters/RecipeFilters';
import MealPlanConfirmationPopup from './components/AddToCart/MealPlanConfirmationPopup';
import RecipeDetailModal from './components/RecipeDetailModal/RecipeDetailModal';
import MealPlanSummaryModal from './components/AddToCart/MealPlanSummaryModal';
import PaymentGatewayModal from './components/payment/PaymentGatewayModal';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [recipes, setRecipes] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [recipesPerPage, setRecipesPerPage] = useState(getRecipesPerPage());
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [filters, setFilters] = useState({
    cuisine: '',
    mealType: '',
    prepTime: '',
    dietaryTag: ''
  });

  // State for meal plan confirmation popup
  const [showMealPlanConfirmationPopup, setShowMealPlanConfirmationPopup] = useState(false);
  const [popupRecipeName, setPopupRecipeName] = useState('');
  
  // State for recipe detail modal
  const [showRecipeDetailModal, setShowRecipeDetailModal] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  
  // State for meal plan
  const [mealPlan, setMealPlan] = useState([]);
  const [showMealPlanSummaryModal, setShowMealPlanSummaryModal] = useState(false);
  
  // State for ingredient order gateway modal
  const [showPaymentGatewayModal, setShowPaymentGatewayModal] = useState(false);
  const [estimatedIngredientCount, setEstimatedIngredientCount] = useState(0);
  
  const fetchRecipes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setRecipes(dummyRecipesAPIResponse);
      setFilteredRecipes(dummyRecipesAPIResponse);
    }
    catch (err) {
      setError('Không thể tải công thức. Vui lòng thử lại sau.');
      console.error('Lỗi khi tải công thức:', err);
    }
    finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRecipes();
  }, [fetchRecipes]);

  // Handle navigation link click to scroll smoothly
  const handleNavLinkClick = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  function getRecipesPerPage() {
    const width = window.innerWidth;
    if (width >= 1280) return 4;
    if (width >= 1024) return 3;
    if (width >= 768) return 2;
    return 2;
  }

  useEffect(() => {
    const handleResize = () => {
      setRecipesPerPage(getRecipesPerPage());
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Aplly filters to recipes
  useEffect(() => {
    let tempRecipes = recipes;

    // Filter by search term
    if (searchTerm) {
      const lowercasedSearchTerm = searchTerm.toLowerCase();
      tempRecipes = tempRecipes.filter(recipe =>
        recipe.name.toLowerCase().includes(lowercasedSearchTerm) ||
        (recipe.description && recipe.description.toLowerCase().includes(lowercasedSearchTerm)) ||
        (recipe.ingredients && recipe.ingredients.some(ing => ing.toLowerCase().includes(lowercasedSearchTerm)))
      );
    }

    // Filter by cuisine
    if (filters.cuisine) {
      tempRecipes = tempRecipes.filter(recipe => recipe.cuisine === filters.cuisine);
    }

    // Filter by Meal Type
    if (filters.mealType) {
      tempRecipes = tempRecipes.filter(recipe => recipe.mealType === filters.mealType);
    }

    // Filter by Prep Time
    if (filters.prepTime) {
      tempRecipes = tempRecipes.filter(recipe => recipe.prepTime === filters.prepTime);
    }

    // Filter by Dietary Tag (NEW)
    if (filters.dietaryTag) {
      tempRecipes = tempRecipes.filter(recipe =>
        recipe.dietaryTags && recipe.dietaryTags.includes(filters.dietaryTag)
      );
    }

    setFilteredRecipes(tempRecipes);
    setCurrentPage(1); // Reset to first page when filters change
  }, [recipes, filters, searchTerm]);

  // Handle filter change from dropdowns
  const handleFilterChange = (filterName, value) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      [filterName]: value,
    }));
  };

  // Clear all filters
  const handleClearFilters = () => {
    setFilters({
      cuisine: '',
      mealType: '',
      prepTime: '',
      dietaryTag: '', // Clear new dietary tag filter
    });
    // setSearchTerm(''); // Also clear search term
  };

  const handeleRecipeClick = (recipe) => {
    setSelectedRecipe(recipe);
    setShowRecipeDetailModal(true);
  };
  
  // Add recipe to meal plan
  const handleAddToMealPlan = (recipeToAdd, servings) => {
    const mealPlanItemId = Date.now() + '-' + recipeToAdd.id;
    const newMealPlanItem = {
      id: mealPlanItemId,
      recipeId: recipeToAdd.id,
      servings: servings, // Store servings from modal
    };

    setMealPlan(prevMealPlan => [...prevMealPlan, newMealPlanItem]);
    setPopupRecipeName(recipeToAdd.name);
    setShowMealPlanConfirmationPopup(true);
  };
  
  // Remove item from meal plan
  const handleRemoveFromMealPlan = (mealPlanItemId) => {
    setMealPlan(prevMealPlan => prevMealPlan.filter(item => item.id !== mealPlanItemId));
  };

  // Handle proceed to ingredient order
  const handleProceedToIngredientOrder = (totalItems) => {
    setEstimatedIngredientCount(totalItems * 10000);
    setShowMealPlanSummaryModal(false); // Close meal plan summary modal
    setShowPaymentGatewayModal(true); // Open ingredient order gateway
  };

  // Handle order success
  const handleOrderSuccess = () => {
    setMealPlan([]); // Clear meal plan on successful order
    console.log("Ingredient order successful! Meal plan cleared.");
  };

  // Handle order failure
  const handleOrderFailure = () => {
    console.log("Ingredient order failed. Please try again.");
  };
  
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col font-inter">
      <style>
        {`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');
        .font-inter {
          font-family: 'Inter', sans-serif;
        }
        html {
          scroll-behavior: smooth;
        }
        @keyframes fade-in-down {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-down {
          animation: fade-in-down 0.5s ease-out forwards;
        }
        `}
      </style>
      <Header
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onClearSearchTerm={() => setSearchTerm('')}
        mealPlanItemCount={mealPlan.length}
        onMealPlanClick={() => setShowMealPlanSummaryModal(true)}
        onNavLinkClick={handleNavLinkClick}
      />
      <main className="flex-1 container mx-auto px-4 py-6">
        <HeroSlider />
        <RecipeFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
          allRecipes={recipes}
        />
        {loading ? (
          <div className="text-center text-orange-600 text-lg font-semibold mt-8">Đang tải công thức...</div>
        ) : error ? (
          <div className="text-center text-red-600 text-lg font-semibold mt-8">{error}</div>
        ) : (
          <RecipeList
            recipes={filteredRecipes}
            onClick={handeleRecipeClick}
            currentPage={currentPage}
            recipesPerPage={recipesPerPage}
            totalRecipes={filteredRecipes.length}
            onPageChange={handlePageChange}
          />
        )}
      </main>
      
      {showRecipeDetailModal && selectedRecipe && (
        <RecipeDetailModal
          recipe={selectedRecipe}
          onClose={() => setShowRecipeDetailModal(false)}
          onAddToMealPlan={handleAddToMealPlan}
        />
      )}
      
      {showMealPlanSummaryModal && (
        <MealPlanSummaryModal
          mealPlan={mealPlan}
          recipesData={recipes} // Pass all recipes to resolve details
          onClose={() => setShowMealPlanSummaryModal(false)}
          onRemoveFromMealPlan={handleRemoveFromMealPlan}
          onProceedToIngredientOrder={handleProceedToIngredientOrder}
        />
      )}
      
      {showMealPlanConfirmationPopup && (
        <MealPlanConfirmationPopup
          recipeName={popupRecipeName}
          onClose={() => setShowMealPlanConfirmationPopup(false)}
        />
      )}
      
      {showPaymentGatewayModal && (
        <PaymentGatewayModal
          totalAmount={estimatedIngredientCount}
          onClose={() => setShowPaymentGatewayModal(false)}
          onPaymentSuccess={handleOrderSuccess}
          onPaymentFailure={handleOrderFailure}
        />
      )}
      
    </div>
  );
}

export default App;
