import { NavLink } from "react-router-dom";

import type { NavigationItem as NavigationItemType } from "./Navbar.types";

interface Props {
  item: NavigationItemType;
  onClick?: () => void;
  variant?: "default" | "mobile";
}

export function NavigationItem({ item, onClick, variant = "default" }: Props) {
  return (
    <NavLink
      to={item.href}
      onClick={onClick}
      className={({ isActive }) =>
        variant === "mobile"
          ? `
              flex
              w-full
              items-center
              rounded-xl
              px-4
              py-3
              text-base
              font-medium
              transition-all
              duration-300
              ${
                isActive
                  ? "bg-[#0078F8]/10 text-[#0078F8] font-semibold"
                  : "text-slate-700 hover:bg-[#0078F8]/5 hover:text-[#0078F8]"
              }
            `
          : `
              font-medium
              transition-colors
              duration-300
              ${isActive ? "text-primary" : "text-slate-700 hover:text-primary"}
            `
      }
    >
      {item.label}
    </NavLink>
  );
}
