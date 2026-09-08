import React from "react";
import Container from "../../../Shared/Container";
import SectionTitle from "../../../Components/Common/SectionTitle";
import HorizontalCard from "../../../Components/Common/HorizontalCard";

const About = ({ aboutData }) => {
    const item = aboutData?.items?.[0];
    const imageBaseUrl = import.meta.env.VITE_IMAGE_BASE_URL;


    return (
        <section className="pt-12 xl:pt-30">
            <Container>
                {/* <SectionTitle
                    title={aboutData?.title}
                    description={aboutData?.subtitle}
                    width="50%"
                    align="center"
                /> */}

                <div className="mt-5 md:mt-12">
                    <HorizontalCard
                        title={item?.title}
                        description={item?.description}
                        image={`${imageBaseUrl}${item?.image}`}
                        reverse={false}
                    />
                </div>
            </Container>
        </section>
    );
};

export default About;