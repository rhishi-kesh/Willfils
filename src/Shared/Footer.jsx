import React from "react";
import Container from "./Container";
import { Link } from "react-router-dom";
import { useGetHomePage } from "../Hooks/api/cms_api";
import { Facebook, Instagram, Location, Message, Phone, Twitter } from "./SVG/SvgContainer";

const BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL;

const SOCIAL_ICON_MAP = {
  facebook: <Facebook />,
  instagram: <Instagram />,
  twitter: <Twitter />,
};

const Footer = () => {
  const { data } = useGetHomePage();
  const pageData = data?.data;
  const footerData = pageData?.footer_section;

  const settings = footerData?.items?.settings;
  const socialMedia = footerData?.items?.social_media || [];
  const logo = settings?.logo ? `${BASE_URL}/${settings.logo}` : null;

  return (
    <footer className="mt-10 lg:mt-20 relative bg-[#0B1C32]">
      <Container>
        <div className="block md:grid grid-cols-3 lg:grid-cols-5 gap-5 items-top py-10">

          {/* Logo + Socials */}
          <div className="col-span-3 lg:col-span-2 mb-0 md:mb-5 lg:mb-0">
            <div className="flex justify-start items-center gap-2">
              {logo && (
                <img src={logo} alt={settings?.system_name} className="w-16" />
              )}
              <div>
                <p className="text-white!">{footerData?.title}</p>
                <p className="text-white! text-sm! font-light">{footerData?.subtitle}</p>
              </div>
            </div>
            <div className="mt-4 md:mt-8 flex justify-start items-center gap-5">
              {socialMedia.map((item) => (
                <a                              // ✅ opening <a tag was missing
                  key={item.id}
                  href={item.profile_link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {SOCIAL_ICON_MAP[item.social_media]}
                </a>
              ))}
            </div>
          </div>                               {/* ✅ this closing tag was missing */}

          {/* Quick Links */}
          <div className="mt-8 md:mt-0">
            <p className="text-white! text-xl!">Quick Links</p>
            <ul className="mt-3 md:mt-5 flex flex-col gap-4 text-white font-light">
              <li><Link to="/service">Service</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/blogs">Blog</Link></li>
              <li><Link to="/partner">Partner</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="mt-8 md:mt-0">
            <p className="text-white! text-xl!">Service</p>
            <ul className="mt-3 md:mt-5 flex flex-col gap-4 text-white font-light">
              <li><Link to="/service/soc">Managed SOC Service</Link></li>
              <li><Link to="/service/security">Security Service</Link></li>
              <li><Link to="/service/ai-powered">AI/ML Solutions Service</Link></li>
              <li><Link to="/service/devops-consulting">DevOps Consulting Service</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="mt-8 md:mt-0">
            <p className="text-white! text-xl!">Contact</p>
            <ul className="mt-3 md:mt-5 flex flex-col gap-4 text-white font-light">
              <li className="flex justify-start items-center gap-2">
                <Message />
                <span>{settings?.email}</span>
              </li>
              <li className="flex justify-start items-center gap-2">
                <Phone />
                <span>+1 (301) 410-3626</span>
              </li>
              <li className="flex justify-start items-center gap-2">
                <Location />
                <span>Towson, MD</span>
              </li>
            </ul>
          </div>

        </div>
        <hr className="pt-10 text-[#F7F7F7] opacity-20" />
        <p className="text-[#99A1AF] text-center -mt-5 pb-7">
          {settings?.copyright_text}
        </p>
      </Container>
    </footer>
  );
};

export default Footer;