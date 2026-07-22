import { NavLink } from "react-router";

export function Header() {
  return (
    <nav className="text-red-500 ">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
    </nav>
  )
}