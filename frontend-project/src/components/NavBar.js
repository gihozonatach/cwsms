import React from "react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/cars", label: "Car Management" },
  { to: "/packages", label: "Package Management" },
  { to: "/service-packages", label: "Service Package" },
  { to: "/payments", label: "Payment" },
  { to: "/reports", label: "Reports Dashboard" }
];

function NavBar() {
  return (
    <nav className="bg-blue-700 text-white">
      <div className="mx-auto flex max-w-7xl flex-wrap gap-2 p-4">
        <h1 className="mr-6 text-xl font-bold">SmartPark CWSMS</h1>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `rounded px-3 py-1 text-sm ${isActive ? "bg-white text-blue-700" : "hover:bg-blue-600"}`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default NavBar;
