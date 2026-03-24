import React from "react";
import Container from "../../../Shared/Container";
import SectionTitle from "../../../Components/Common/SectionTitle";
import Logo1 from "../../../assets/partner-1.png";
import Logo2 from "../../../assets/partner-2.png";
import Logo3 from "../../../assets/partner-3.png";
import Logo4 from "../../../assets/partner-4.png";
import Logo5 from "../../../assets/partner-5.png";
import Logo6 from "../../../assets/partner-6.png";
import Logo7 from "../../../assets/partner-7.png";
import Logo8 from "../../../assets/partner-8.png";

import Slider from "../../../Components/Common/Slider";

const partners = [
  Logo1,
  Logo2,
  Logo3,
  Logo4,
  Logo5,
  Logo6,
  Logo7,
  Logo8,
];

const Partner = () => {
  return (
    <section className="pt-5 md:py-10">
        <Container>
            <SectionTitle
                title="Our Trusted Partner Ecosystem"
                description="We integrate and resell solutions from industry-leading cybersecurity vendors to provide you with a best-in-class, unified security posture."
                width="90%"
                align="center"
            />
            <Slider partners={partners} />
        </Container>
    </section>
  );
};

export default Partner;