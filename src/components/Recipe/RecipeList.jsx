import React from 'react'
import RecipeCard from './RecipeCard';
import Pagination from './Pagination';

function RecipeList({ recipes, onClick, currentPage, recipesPerPage, totalRecipes, onPageChange }) {
    // vị trí cuối của trang hiện tại
    const indexOfLastRecipe = currentPage * recipesPerPage;
    // vị trí đầu của trang hiện tại
    const indexOfFirstRecipe = indexOfLastRecipe - recipesPerPage;
    // lấy danh sách công thức cho trang hiện tại
    const currentRecipes = recipes.slice(indexOfFirstRecipe, indexOfLastRecipe);

    return (
        <section id='recipes' className='py-8'>
            <h2
                className='text-3xl font-bold text-center text-gray-800 mb-6'
            >
                Các Công Thức Nổi Bật
            </h2>
            {currentRecipes.length > 0 ? (
                <div 
                    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-4"
                >
                    {currentRecipes.map((recipe) => (
                        <RecipeCard
                            key={recipe.id}
                            recipe={recipe}
                            onClick={onClick}
                        />
                    ))}
                </div>
            ) : (
                <p className='text-center text-gray-600 text-lg'>
                    Không có công thức nào phù hợp với tìm kiếm của bạn. Vui lòng thử lại với từ khóa khác.
                </p>
            )}
            <Pagination
                recipesPerPage={recipesPerPage}
                totalRecipes={totalRecipes}
                currentPage={currentPage}
                onPageChange={onPageChange}
            />
        </section>
    )
}

export default RecipeList
