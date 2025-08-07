import React from "react";
import Logo from "./Logo";
import SearchAndMealPlan from "./SearchAndMealPlan";
import NavLinks from "./NavLinks";
import NavLinkMobile from "./NavLinkMobile";

const Header = ({ onNavLinkClick, searchTerm, onSearchChange, onClearSearchTerm, mealPlanItemCount, onMealPlanClick }) => {
    return(
        <header className="bg-gradient-to-r from-orange-500 to-orange-700 
                            p-4 shadow-lg flex flex-col md:flex-row justify-between 
                            items-center rounded-b-lg sticky top-0 z-50"
        >
            <div className="flex items-center justify-between w-full md:w-auto mb-4 md:mb-0">
                <Logo />
                <NavLinkMobile
                    onNavLinkClick={onNavLinkClick}
                />
            </div>
            
            <NavLinks
                onNavLinkClick={onNavLinkClick}
            />
            
            <SearchAndMealPlan
                searchTerm={searchTerm}
                onSearchChange={onSearchChange}
                onClearSearchTerm={onClearSearchTerm}
                mealPlanItemCount={mealPlanItemCount}
                onMealPlanClick={onMealPlanClick}
            />
        </header>
    );
};

export default Header;