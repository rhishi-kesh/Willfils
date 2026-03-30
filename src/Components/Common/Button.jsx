import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Arrow } from "../../Shared/SVG/SvgContainer"

const Button = ({
    text = "Request a demo",
    variant = "primary", // primary | secondary
    showArrow = true,
    className = "",
    to = "/"
    }) => {

    const variants = {
        primary: "bg-gradient-to-b from-primary to-primary-v2 text-white",
        secondary: "bg-white text-black",
    };

    return (
        <Link to={to} className={`px-3 md:px-4 py-2 md:py-3 lg:px-6 lg:py-4 rounded-lg flex items-center gap-4 text-sm md:text-lg hover:scale-105 cursor-pointer ${variants[variant] || ""}
        ${className}`}>
            <span>{text}</span>
            {showArrow && <Arrow />}
        </Link>
    );
};

export default Button;