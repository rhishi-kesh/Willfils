import React from "react";
import { Link } from "react-router-dom";
import { Arrow } from "../../Shared/SVG/SvgContainer";

const Button = ({
    text = "Request a demo",
    variant = "primary",
    showArrow = true,
    className = "",
    to = null,
    disabled = false,
    type = "button",
    onClick,
}) => {
    const variants = {
        primary: "bg-gradient-to-b from-primary to-primary-v2 text-white",
        secondary: "bg-white text-black",
    };

    const baseClass = `px-3 md:px-4 py-2 md:py-3 lg:px-6 lg:py-4 rounded-lg flex items-center gap-4 text-sm md:text-lg hover:scale-105 duration-300 ease-in-out cursor-pointer ${variants[variant] || ""} ${className}`;

    if (to) {
        return (
            <Link to={to} className={baseClass}>
                <span>{text}</span>
                {showArrow && <Arrow />}
            </Link>
        );
    }

    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={`${baseClass} disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100`}
        >
            <span>{text}</span>
            {showArrow && <Arrow />}
        </button>
    );
};

export default Button;