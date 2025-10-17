import React from "react";
import { NavLink } from "react-router";

const MyLink = ({ to, children }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        isActive
          ? "text-purple-600 font-bold underline underline-offset-4"
          : "text-slate-400 font-semibold hover:text-purple-500 transition-colors"
      }
    >
      {children}
    </NavLink>
  );
};

export default MyLink;
