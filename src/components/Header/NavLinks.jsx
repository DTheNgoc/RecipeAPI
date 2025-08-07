const NavLinks = ({ onNavLinkClick }) => {
    return(
        <nav  className="hidden md:flex space-x-6 text-lg font-medium">
            <a 
                href="#home"
                onClick={() => onNavLinkClick('home')}
                className="text-white hover:text-orange-200 transition-colors duration-200"
            >
                Trang Chủ
            </a>
            <a 
                href="#recipes"
                onClick={() => onNavLinkClick('recipes')}
                className="text-white hover:text-orange-200 transition-colors duration-200"
            >
                Công Thức
            </a>
        </nav>
    );
};

export default NavLinks;