import React from "react";
import Button from "./Button";

const ContactForm = ({ logo }) => {
    return (
        <div className="shadow-lg p-1 md:py-2 md:px-5 rounded-lg border border-stone-100 w-full lg:w-[70%] mx-auto mt-10">
            <div className="flex justify-center items-center mb-5 md:mb-8">
                {logo && <img src={logo} alt="logo" className="w-30" />}
            </div>
            <form action="" method="" className="block md:grid grid-cols-2 justify-between items-center gap-5 p-1">
                <div className="flex flex-col w-full mt-2">
                    <label htmlFor="name" className="font-normal mb-1">
                        Full Name
                        <span className="text-red-500">*</span>
                    </label>
                    <input type="text" placeholder="John Doe" id="name" name="name" className="border border-stone-200 rounded-lg px-4 py-2 w-full placeholder:text-stone-300 placeholder:font-light" />
                </div>
                <div className="flex flex-col w-full mt-2">
                    <label htmlFor="email" className="font-normal mb-1">
                        Business Email
                        <span className="text-red-500">*</span>
                    </label>
                    <input type="email" placeholder="John@company.com" id="email" name="email" className="border border-stone-200 rounded-lg px-4 py-2 w-full placeholder:text-stone-200 placeholder:font-light" />
                </div>
                <div className="flex flex-col w-full mt-2">
                    <label htmlFor="companyName" className="font-normal mb-1">
                        Company Name
                    </label>
                    <input type="text" placeholder="Acme Corporation" id="companyName" name="companyName" className="border border-stone-200 rounded-lg px-4 py-2 w-full placeholder:text-stone-300 placeholder:font-light" />
                </div>
                <div className="flex flex-col w-full mt-2">
                    <label htmlFor="phone" className="font-normal mb-1">
                        Phone Number
                    </label>
                    <input type="text" placeholder="+1 (555) 123-4569" id="phone" name="phone" className="border border-stone-200 rounded-lg px-4 py-2 w-full placeholder:text-stone-300 placeholder:font-light" />
                </div>
                <div className="flex flex-col w-full mt-2">
                    <label htmlFor="serviceInterest" className="font-normal mb-1">
                        Service Interest
                        <span className="text-red-500">*</span>
                    </label>
                    <select placeholder="Select Timeline" id="serviceInterest" name="serviceInterest" className="border border-stone-200 rounded-lg px-4 py-2 w-full placeholder:text-stone-300 placeholder:font-light">
                        <option value="">Select Timeline</option>
                        <option value="Managed SOC">Managed SOC</option>
                        <option value="AI Security Solutions">AI Security Solutions</option>
                        <option value="DevOps Consulting">DevOps Consulting</option>
                        <option value="Partner Solutions">Partner Solutions</option>
                        <option value="General Inquiry">General Inquiry</option>
                    </select>
                </div>
                <div className="flex flex-col w-full mt-2">
                    <label htmlFor="companySize" className="font-normal mb-1">
                        Company Size
                    </label>
                    <select placeholder="Select Company Size" id="companySize" name="companySize" className="border border-stone-200 rounded-lg px-4 py-2 w-full placeholder:text-stone-300 placeholder:font-light">
                        <option value="">Select Company Size</option>
                        <option value="1-10 Employees">1-10 Employees</option>
                        <option value="11-50 Employees">11-50 Employees</option>
                        <option value="51-200 Employees">51-200 Employees</option>
                        <option value="201-1000 Employees">201-1000 Employees</option>
                        <option value="1000+ Employees">1000+ Employees</option>
                    </select>
                </div>
                <div className="flex flex-col w-full mt-2">
                    <label htmlFor="timeline" className="font-normal mb-1">
                        Timeline
                    </label>
                    <select placeholder="Select Timeline" id="timeline" name="timeline" className="border border-stone-200 rounded-lg px-4 py-2 w-full placeholder:text-stone-300 placeholder:font-light">
                        <option value="">Select Timeline</option>
                        <option value="Immediate(0-30 days)">Immediate(0-30 days)</option>
                        <option value="Within a month">Within a month</option>
                        <option value="Within 3 months">Within 3 months</option>
                        <option value="Just exploring">Just exploring</option>
                    </select>
                </div>
                <div className="flex flex-col w-full mt-2">
                    <label htmlFor="budgetRange" className="font-normal mb-1">
                        Budget Range
                    </label>
                    <select placeholder="Select Budget Range" id="budgetRange" name="budgetRange" className="border border-stone-200 rounded-lg px-4 py-2 w-full placeholder:text-stone-300 placeholder:font-light">
                        <option value="">Select Budget Range</option>
                        <option value="Under $10k">Under $10k</option>
                        <option value="$10k-$50k">$10k-$50k</option>
                        <option value="$51k-$100k">$51k-$100k</option>
                        <option value="$101k-$500k">$101k-$500k</option>
                        <option value="$500k+">$500k+</option>
                    </select>
                </div>
                <div className="flex flex-col w-full col-span-2 mt-2">
                    <label htmlFor="securityChallenges" className="font-normal mb-1">
                        Tell us about your security challenges
                    </label>
                    <textarea name="securityChallenges" id="securityChallenges" rows={4} placeholder="Describe your current security concerns..." className="border border-stone-200 rounded-lg px-4 py-2 w-full placeholder:text-stone-300 placeholder:font-light"></textarea>
                </div>
                <p className="w-full col-span-2 font-light mt-2">By submitting this form, you agree to our privacy policy. We'll only use your information to contact you about your security needs.</p>
                <div className="w-full col-span-2 flex justify-center items-center my-5">
                    <Button text="Get Free Security Assessment" showArrow={false} />
                </div>
            </form>
        </div>
    );
};

export default ContactForm;