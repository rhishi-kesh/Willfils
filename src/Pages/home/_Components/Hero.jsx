import React from "react";
import Container from "../../../Shared/Container";
import Button from "../../../Components/Common/Button";
import { Check } from "../../../Shared/SVG/SvgContainer";

const Hero = ({ heroData }) => {
    const imageBaseUrl = import.meta.env.VITE_IMAGE_BASE_URL;
    return (
        <header className="hero-bg h-screen md:h-130 lg:h-screen text-center relative bg-cover bg-bottom text-white"
            style={{ backgroundImage: `url(${imageBaseUrl}${heroData?.background_image})` }}>
            <Container>
                <div className="py-15 lg:py-60">
                    <h2 className="text-3xl lg:text-8xl font-medium">{heroData?.title}</h2>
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
                <div className="shadow-lg w-full lg:w-[70%] bg-white text-black mx-auto flex flex-col md:flex-row justify-between items-center gap-5 md:gap-3 px-10 py-4 rounded-lg -mt-10 md:-mt-5 lg:-mt-15 xl:-mt-35 2xl:-mt-15">
                    {heroData?.items?.map((item, index) => (
                        <div key={index}>
                            <h3 className="mb-2 md:mb-4">{item.title}</h3>
                            <p className="text-stone-400">{item.subtitle}</p>
                        </div>
                    ))}
                </div>
            </Container>
        </header>
    );
};

export default Hero;
