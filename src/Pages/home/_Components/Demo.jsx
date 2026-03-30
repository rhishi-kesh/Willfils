import React from "react";
import { Link } from "react-router-dom";
import Container from "../../../Shared/Container";
import Button from "../../../Components/Common/Button";

const Demo = () => {
  return (
    <section className="pt-5 mb-0 lg:pt-14 lg:pb-0">
        <Container>
            <div className="w-full lg:w-[80%] bg-linear-to-r to-[#0F2847] from-[#646A83] mx-auto p-15 rounded-3xl">
                <h3 className="text-white!">Ready to Transform Your Business?</h3>
                <p className="text-white! mt-5 mb-10 font-light">Let's discuss how we can help you achieve your technology goals</p>
                <div className="flex justify-center items-center">
                    <Button text="Request a demo" variant="secondary" showArrow={false} to="/contact"/>
                </div>
            </div>
        </Container>
    </section>
  );
};

export default Demo;