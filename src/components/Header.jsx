import React from "react";

const Header = () => {
  return (
    <>
      {/* Decorative background elements */}
      <div className="bg-blob blob-top" />
      <div className="bg-blob blob-bottom" />

      <header className="header-section">
        <h1 className="main-title">Area Weather Report</h1>
        <p className="sub-title">Your window to the world's weather</p>
      </header>
    </>
  );
};

export default Header;
