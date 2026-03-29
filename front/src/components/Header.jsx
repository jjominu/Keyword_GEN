import React from 'react';

const Header = () => {
    return (
        <div className="navbar-wrapper">
            <header className="navbar">
                <div className="nav-left">
                    <div className="logo">로우워드</div>
                </div>
                <div className="nav-right">
                    {/* Removed dummy login/search */}
                </div>
            </header>
        </div>
    );
};

export default Header;
