import React from "react";
import { NavLink } from "react-router-dom";

const Button = ({ text, className = "", id, onClick, disabled }) => {
  return (
    <button
      disabled={disabled}
      id={id}
      onClick={onClick}
      className={`font-semibold cursor-pointer rounded-full shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl ${className}`}
    >
      <span className="relative z-10">{text}</span>
    </button>
  );
};

export const BlackBgButton = ({ text, canHover }) => {
  let baseStyle = `bg-[#1A1A1A] font-bold text-white text-center m-3.5 p-2 rounded-full cursor-pointer`;
  let hoverStyle = `hover:bg-[#E5E5E5] hover:text-black hover:border-2 hover:border-gray-500`;

  let finalStyle = canHover ? `${baseStyle} ${hoverStyle}` : baseStyle;
  return <div className={finalStyle}>{text}</div>;
};

export const GrayBgButton = ({ text, canHover }) => {
  let baseStyle = `bg-[#E5E5E5] font-bold text-black text-center m-3.5 p-3 rounded-full cursor-pointer`;
  let hoverStyle = `hover:bg-[#1A1A1A] hover:text-white`;

  let finalStyle = canHover ? `${baseStyle} ${hoverStyle}` : baseStyle;
  return <div className={finalStyle}>{text}</div>;
};

export const NavigationButton = ({ label, icon: Icon, route, canShowBadge, badgeCount }) => {
  return (
    <NavLink
      to={route}
      key={label}
      className={({ isActive }) =>
        `flex-1 py-1.5 transition-all duration-150 select-none ${
          isActive ? "text-black font-extrabold" : "text-gray-400 hover:text-gray-700 font-medium"
        }`
      }
    >
      <div className="flex flex-col items-center justify-center gap-1">
        <div className="relative inline-flex items-center justify-center">
          {typeof Icon === "string" ? (
            <img src={Icon} alt={label} className="w-5 h-5 object-contain" />
          ) : typeof Icon === "function" || (typeof Icon === "object" && Icon !== null) ? (
            <Icon className="w-5 h-5" />
          ) : null}

          {canShowBadge && badgeCount > 0 && (
            <span className="absolute -top-1.5 -right-2.5 inline-flex items-center justify-center min-w-[17px] h-4 px-1 text-[9px] font-black text-white bg-black border-2 border-white rounded-full shadow-sm">
              {badgeCount > 99 ? "99+" : badgeCount}
            </span>
          )}
        </div>
        <p className="text-[10px] tracking-tight">{label}</p>
      </div>
    </NavLink>
  );
};

export default Button;
