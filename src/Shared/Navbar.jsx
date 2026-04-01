import Container from "./Container";
import Logo from '../assets/Logo.svg'
import Button from "../Components/Common/Button";
import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Close, Hamburger } from './SVG/SvgContainer';

const Navbar = () => {
	const location = useLocation();

	const [isScrolled, setIsScrolled] = useState(false);
	const [isOpen, setIsOpen] = useState(false);

	useEffect(() => {
		if (isOpen) {
			document.body.style.overflow = "hidden";
		} else {
			document.body.style.overflow = "auto";
		}

		return () => {
			document.body.style.overflow = "auto";
		};
	}, [isOpen]);

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 20);
		};

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const navItems = [
		{ name: "Home", path: "/" },
		{ name: "Service", path: "/service" },
		{ name: "About Us", path: "/about" },
		{ name: "Blog", path: "/blogs" },
		{ name: "Partner", path: "/partner" },
		{ name: "Contact Us", path: "/contact" },
	];

	return (
		<nav className="relative lg:fixed top-0 lg:top-12 left-0 w-full z-50 ">
			<Container>
				<div
					className={`flex items-center justify-between px-5 py-4 rounded-xl transition-all duration-300
          ${isScrolled
							? "bg-white shadow-lg border border-gray-200"
							: "bg-white/80 backdrop-blur-md border border-transparent"
						}`}
				>
					<div>
						<Link to="/">
							<img src={Logo} alt="Logo" className="w-20" />
						</Link>
					</div>
					<div
						className={`absolute lg:static top-0 z-60 transition-all duration-300 w-full ${isOpen ? "-left-5" : "-left-160"
							}`}
					>
						<div className="flex flex-col lg:flex-row justify-start lg:justify-end gap-8 lg:gap-50 items-start lg:items-center w-70 lg:w-full h-screen lg:h-auto bg-white lg:bg-transparent ps-8 relative">
							<button className="block lg:hidden absolute right-8 top-8 cursor-pointer p-1 border rounded-full" onClick={() => setIsOpen(false)}>
								<Close />
							</button>
							<div className="block lg:hidden mt-15">
								<img src={Logo} alt="Logo" className="w-20" />
							</div>
							<div>
								<ul className="flex flex-col lg:flex-row justify-end gap-3 lg:gap-8 text-lg">
									{navItems.map((item, index) => (
										<li key={index}>
											<Link
												to={item.path}
												onClick={() => setIsOpen(false)}
												className={`hover:text-primary hover:underline hover:decoration-primary ${location.pathname === item.path
													? "text-primary font-medium"
													: "text-black"
													}`}
											>
												{item.name}
											</Link>
										</li>
									))}
								</ul>
							</div>
							<div>
								<Button to="/contact" />
							</div>
						</div>
					</div>
					<div className="block lg:hidden mb-0 pb-0">
						<button className="mb-0 pb-0 mt-2 cursor-pointer p-1" onClick={() => setIsOpen(true)}>
							<Hamburger />
						</button>
					</div>
				</div>
			</Container>
		</nav>
	);
};

export default Navbar;