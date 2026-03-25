import React from "react";
import { Link } from "react-router-dom";

import Container from "../../../Shared/Container";
import SectionTitle from "../../../Components/Common/SectionTitle";
import ContactForm from "../../../Components/Common/ContactForm";

const Contact = () => {
  return (
     <section className="py-5 md:py-14">
      <Container>
          <SectionTitle
                title="Why Choose Our Security Services"
                description="Expert-led security implementation and management that protects your business 24/7"
                width="100%"
                align="center"
            />
            <div>
                <ContactForm/>
            </div>
      </Container>
    </section>
  );
};

export default Contact;