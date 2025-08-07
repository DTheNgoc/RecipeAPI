import React, { useEffect } from 'react'

function MealPlanConfirmationPopup({ recipeName, onClose }) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 3000); // Tự động đóng sau 3 giây
        return () => clearTimeout(timer);
    }, [onClose]);

    return (
        <div className="fixed top-4 right-4 bg-orange-500 text-white p-4 rounded-lg shadow-lg z-50 animate-fade-in-down font-inter">
            <div className="flex items-center pe-3">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 mr-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                </svg>
                <span>Đã thêm "{recipeName}" vào Kế hoạch bữa ăn!</span>
            </div>
            <button onClick={onClose} className="absolute top-1 right-2 text-white text-xl font-bold">
                &times;
            </button>
        </div>
    );
};

export default MealPlanConfirmationPopup
