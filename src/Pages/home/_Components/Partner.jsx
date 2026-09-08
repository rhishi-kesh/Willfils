import React from "react";
import Container from "../../../Shared/Container";
import Slider from "../../../Components/Common/Slider";
import SectionTitle from "../../../Components/Common/SectionTitle";

const imageBaseUrl = import.meta.env.VITE_IMAGE_BASE_URL;

const Partner = ({ partnerData }) => {
  const partners =
    partnerData?.items?.map((item) => ({
      name: item.name,
      logo: `${imageBaseUrl}${item.logo}`,
      url: item.website_url,
    })) || [];

  return (
    <section className="pt-0 lg:py-10">
      <Container>
        <SectionTitle
          title={partnerData?.title}
          description={partnerData?.subtitle}
          width="90%"
          align="center"
        />
      </Container>
      <div className="w-3/5 mx-auto">
        <Slider partners={partners} blur={true} />
      </div>
    </section>
  );
};

export default Partner;