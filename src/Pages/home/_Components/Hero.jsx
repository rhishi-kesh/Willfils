import React from "react";
import Container from "../../../Shared/Container";
import Button from "../../../Components/Common/Button";
import { Check } from "../../../Shared/SVG/SvgContainer";
import Glove from "../../../assets/glove.svg";

const Hero = ({ heroData }) => {
    const imageBaseUrl = import.meta.env.VITE_IMAGE_BASE_URL;
    return (
        <header className="hero-bg  text-center relative bg-cover bg-bottom text-white"
            style={{ backgroundImage: `url(${imageBaseUrl}${heroData?.background_image})` }}>
            <Container>
                {/* Centered Glove Element */}
                <div className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 z-10 pointer-events-none">
                    <img src={Glove} alt="globe" className="w-40 md:w-60 lg:w-auto" />
                </div>

                <div className="py-15 xl:py-60 relative z-20">
                    <h2 className="text-3xl lg:text-6xl xl:text-8xl font-medium">{heroData?.title}</h2>
                    <p className="text-lg py-4 lg:py-8 text-white!">{heroData?.description}</p>
                    <div className="flex flex-col lg:flex-row justify-center items-center gap-3 lg:gap-5">
                        <Button text="Get Protected Now" to="/contact" />
                        <Button text="Explore Our Service" variant="secondary" to="/service" />
                    </div>
                    <div className="mt-8 flex flex-col lg:flex-row justify-center items-center gap-2 lg:gap-12">
                        <p className="flex gap-2 text-white!">
                            <Check />
                            <span>Certified Experts</span>
                        </p>
                        <p className="flex gap-2 text-white!">
                            <Check />
                            <span>24/7 Support</span>
                        </p>
                        <p className="flex gap-2 text-white!">
                            <Check />
                            <span>Proven Results</span>
                        </p>
                    </div>
                </div>

                <div className="shadow-lg w-full lg:w-[70%] bg-white text-black mx-auto flex flex-wrap justify-center items-center gap-5 md:gap-3 px-10 py-4 rounded-lg z-50 relative  ">
                    {heroData?.items?.map((item, index) => (
                        <div key={index}>
                            <h3 className="mb-2 md:mb-4 text-nowrap">{item.title}</h3>
                            <p className="text-stone-400">{item.subtitle}</p>
                        </div>
                    ))}
                </div>
            </Container>
        </header>
    );
};

export default Hero;