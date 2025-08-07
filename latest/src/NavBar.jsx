import React from 'react'
import {Link} from "react-router-dom";

const NavBar = () => {
  return (
    <div><Link to ="/Home">Home</Link>
    <Link to="/About">About</Link>
    <Link to="/User">User</Link>
    </div>
  )
}

export default NavBar;