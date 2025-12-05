import React from "react";

import { ContactCard } from "@/components/pages/contact";

const ContactUsPage = () => {
  return (
    <>
      <div className="text-center mb-16">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
          Contact Us
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Traders can specify any issues faced by them and request Improvements
        </p>
      </div>
      <ContactCard />
    </>
  );
};

export default ContactUsPage;
