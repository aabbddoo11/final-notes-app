import React from "react";
import logo from '../images/logo.png'
function Nav({ search, setSearch }) {
    return(
        <nav className="navbar">
            <div className="logo-container">
        <img src={logo} alt="Notes Logo" />
        <h1>Notes</h1>
      </div>

      <input
        type="text"
        placeholder="🔍 Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </nav>
    )
}
export default Nav