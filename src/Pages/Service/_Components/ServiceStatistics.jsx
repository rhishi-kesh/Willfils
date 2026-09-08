import React from "react";
import Container from "../../../Shared/Container";

const ServiceStatistics = ({ statisticsData }) => {
    const items = statisticsData?.items || [];

    return (
        <section className="py-5 lg:py-14 mt-10">
            <Container>
                <div className="shadow-lg w-full bg-white border border-gray/10 text-black mx-auto flex flex-col md:flex-row justify-between items-center gap-5 md:gap-3 px-10 py-4 rounded-lg -mt-12 text-center md:text-center">
                    {items.map((item, index) => (
                        <div key={index}>
                            <h3 className="mb-2 md:mb-4">{item.title}</h3>
                            <p className="text-stone-400">{item.subtitle}</p>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default ServiceStatistics;