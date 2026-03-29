import { Link, useLocation } from "react-router-dom";
import Container from "./Container";
import Logo from '../assets/Logo.svg'
import Button from "../Components/Common/Button";
import {Close} from './SVG/SvgContainer';

const Navbar = () => {
	const location = useLocation();

	const navItems = [
		{ name: "Home", path: "/" },
		{ name: "Service", path: "/service" },
		{ name: "About Us", path: "/about" },
		{ name: "Blog", path: "/blogs" },
		{ name: "Partner", path: "/partner" }, // ⚠️ not in routes yet
		{ name: "Contact Us", path: "/contact" },
	];

  return (
    <nav className="relative md:fixed top-0 md:top-12 left-0 w-full z-50 ">
      <Container>
        <div className="flex items-center justify-between px-5 py-4 rounded-xl bg-white/80">
          <div>
			<Link to="/">
            <img src={Logo} alt="Logo" className="w-20" />
			</Link>
          </div>
          <div className="absolute md:static w-full left-0 top-0 z-60 ">
            <div className="flex flex-col md:flex-row justify-start md:justify-end gap-8 md:gap-50 items-start md:items-center w-70 md:w-full h-screen md:h-auto bg-white md:bg-transparent ps-8 relative">
				<button className="block md:hidden absolute right-8 top-8 cursor-pointer p-1 border rounded-full">
					<Close />
				</button>
				<div className="block md:hidden mt-15">
					<img src={Logo} alt="Logo" className="w-20" />
				</div>
				<div>
					<ul className="flex flex-col md:flex-row justify-end gap-3 md:gap-8 text-lg">
						{navItems.map((item, index) => (
							<li key={index}>
							<Link
								to={item.path}
								className={`hover:text-primary hover:underline hover:decoration-primary ${
								location.pathname === item.path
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
					<Button to="/contact"/>
				</div>
			</div>
          </div>
        </div>
      </Container>
    </nav>
  );
};

export default Navbar;