import React from "react";
import Container from "./Container";
import Logo from "../assets/footer_logo.png"
import { Facebook, Instagram, Location, Message, Phone, Twitter } from "./SVG/SvgContainer";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="mt-10 lg:mt-20  relative bg-[#0B1C32]">
      <Container>
        <div className="block md:grid grid-cols-3 lg:grid-cols-5 gap-5 items-top py-10">
          <div className="col-span-3 lg:col-span-2 mb-0 md:mb-5 lg:mb-0">
              <div className="flex justify-start items-center gap-2">
                <div>
                  <img src={Logo} alt="" className="w-16" />
                </div>
                <div>
                  <p className="text-white!">GLOBAL NEW TECH</p>
                  <p className="text-white! text-sm! font-light">INNOVATION SECURITY SERVICES</p>
                </div>
              </div>
              <div className="mt-4 md:mt-8 flex justify-start items-center gap-5">
                <a href="" _blank="true">
                    <Facebook/>
                </a>
                <a href="" _blank="true">
                    <Instagram/>
                </a>
                <a href="" _blank="true">
                    <Twitter/>
                </a>
              </div>
          </div>
          <div className="mt-8 md:mt-0">
            <p className="text-white! text-xl!">Quick Links</p>
            <ul className="mt-3 md:mt-5 flex flex-col gap-4 text-white font-light">
              <li>
                <Link to="/service">Service</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/blogs">Blog</Link>
              </li>
              <li>
                <Link to="/partner">Partner</Link>
              </li>
            </ul>
          </div>
          <div className="mt-8 md:mt-0">
            <p className="text-white! text-xl!">Service</p>
            <ul className="mt-3 md:mt-5 flex flex-col gap-4 text-white font-light">
              <li>
                <Link to="/service/soc">Managed SOC Service</Link>
              </li>
              <li>
                <Link to="/service/security">Security Service</Link>
              </li>
              <li>
                <Link to="/service/ai-powered">AI/ML Solutions Service</Link>
              </li>
              <li>
                <Link to="/service/devops-consulting">DevOps Consulting Service</Link>
              </li>
            </ul>
          </div>
          <div className="mt-8 md:mt-0">
            <p className="text-white! text-xl!">Contact</p>
            <ul className="mt-3 md:mt-5 flex flex-col gap-4 text-white font-light">
              <li className="flex justify-start items-center gap-2">
                <span>
                  <Message/>
                </span>
                <span>info@globalnewtech.com</span>
              </li>
              <li className="flex justify-start items-center gap-2">
                <span>
                  <Phone/>
                </span>
                <span>+1 (301) 410-3626</span>
              </li>
              <li className="flex justify-start items-center gap-2">
                <span>
                  <Location/>
                </span>
                <span>Towson, MD</span>
              </li>
            </ul>
          </div>
        </div>
        <hr className="pt-10 text-[#F7F7F7] opacity-20"/>
        <p className="text-[#99A1AF] text-center -mt-5 pb-7">© 2026 Global New Tech, LLC. All rights reserved.</p>
      </Container>
    </footer>
  );
};

export default Footer;
