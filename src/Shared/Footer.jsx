import React from "react";
import Container from "./Container";
import Logo from "../assets/footer_logo.png"
import { Facebook, Instagram, Location, Message, Phone, Twitter } from "./SVG/SvgContainer";

const Footer = () => {
  return (
    <footer className="mt-20  relative bg-[#0B1C32]">
      <Container>
        <div className="block md:grid grid-cols-5 items-top py-10">
          <div className="col-span-2">
              <div className="flex justify-start items-center gap-2">
                <div>
                  <img src={Logo} alt="" className="w-16" />
                </div>
                <div>
                  <p className="text-white!">GLOBAL NEW TECH</p>
                  <p className="text-white! text-sm! font-light">INNOVATION SECURITY SERVICES</p>
                </div>
              </div>
              <div className="mt-8 flex justify-start items-center gap-5">
                <a href="">
                    <Facebook/>
                </a>
                <a href="">
                    <Instagram/>
                </a>
                <a href="">
                    <Twitter/>
                </a>
              </div>
          </div>
          <div>
            <p className="text-white! text-xl!">Quick Links</p>
            <ul className="mt-5 flex flex-col gap-4 text-white font-light">
              <li>
                <a href="">Service</a>
              </li>
              <li>
                <a href="">About</a>
              </li>
              <li>
                <a href="">Blog</a>
              </li>
              <li>
                <a href="">Partner</a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-white! text-xl!">Service</p>
            <ul className="mt-5 flex flex-col gap-4 text-white font-light">
              <li>
                <a href="">Managed SOC</a>
              </li>
              <li>
                <a href="">Security Service</a>
              </li>
              <li>
                <a href="">AI/ML Solutions</a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-white! text-xl!">Contact</p>
            <ul className="mt-5 flex flex-col gap-4 text-white font-light">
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
