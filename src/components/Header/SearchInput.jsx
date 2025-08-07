const SearchInput = ({ searchTerm, onSearchChange, onClearSearchTerm }) => {
    return (
        <div className="relative w-full md:w-auto">
            <input
                type="text"
                placeholder="Tìm kiếm công thức..."
                value={searchTerm}
                className="p-2 rounded-lg border border-gray-300 focus:outline-none 
                            ps-10 pe-10 focus:ring-2 focus:ring-blue-500 w-full xl:w-80 lg:w-80 md-60 font-inter text-gray-800"
                onChange={(e) => onSearchChange(e.target.value)}
            />
            <svg
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg><svg
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            {searchTerm && (
                <button
                    onClick={onClearSearchTerm}
                    className="absolute right-4 text-gray-400 hover:text-gray-600 text-3xl"
                >
                    &times;
                </button>
            )}
        </div>
    );
};

export default SearchInput;