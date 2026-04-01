import React from "react";
import Container from "../../../Shared/Container";
import SectionTitle from "../../../Components/Common/SectionTitle";
import ContactForm from "../../../Components/Common/ContactForm";

const BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL;

const Contact = ({ contactData }) => {
  const logo = contactData?.image ? `${BASE_URL}${contactData.image}` : null;

  return (
    <section className="py-5 lg:py-14">
      <Container>
        <SectionTitle
          title={contactData?.title}
          description={contactData?.subtitle}
          width="100%"
          align="center"
        />
        <ContactForm logo={logo} />
      </Container>
    </section>
  );
};

export default Contact;