import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import React from "react";
import { FaInstagram, FaXTwitter } from "react-icons/fa6";
import { SlSocialFacebook } from "react-icons/sl";
import ContactForm from "./contactForm";
import { ShineBorder } from "@/components/ui/shineBorder";

const contactInformation = [
  {
    icon: Phone,
    size: 18,
    label: "+91 91852 43350",
  },
  {
    icon: Mail,
    size: 18,
    label: "info@projournx.com",
  },
  {
    icon: MapPin,
    size: 34,
    label:
      "Hyderguda RoadOld MLA Quarters, Hyderabad Telangana, PIN 500456,India",
  },
];

const contactSocialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/projournx/",
    icons: FaInstagram,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/projournx",
    icons: SlSocialFacebook,
  },
  {
    name: "XTwitter",
    href: "https://twitter.com/projournx",
    icons: FaXTwitter,
  },
];

export const ContactCard = () => {
  return (
    <section className="flex justify-center items-center p-4 mb-12">
      <div className="relative w-full lg:w-[70svw] bg-white/1 border-3 rounded-3xl min-h-[60svh] backdrop-blur-lg  flex flex-col-reverse lg:flex-row">
        <ShineBorder
          shineColor={["#A07CFE", "#FE8FB5", "#FFBE7B"]}
          borderWidth={2}
        />
        <div className="flex flex-col justify-between bg-white/5 rounded-3xl p-16 backdrop-blur-lg">
          <div className="flex flex-col">
            <h3 className="text-xl font-bold">Contact Information</h3>
            <p>Say something to start a live chat!</p>
          </div>
          <div className="flex flex-col gap-8">
            {contactInformation.map((info, _index) => (
              <div className="flex gap-6" key={info.label + _index}>
                <info.icon size={info.size} />
                <span>{info.label}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-4">
            {contactSocialLinks.map((contactSocial, _index) => (
              <Link
                href={contactSocial.href}
                key={contactSocial.href}
                target="_blank"
              >
                <contactSocial.icons
                  className="bg-black/85 p-[5px] hover:bg-white hover:text-black  
                  hover:scale-102 ease-in-out cursor-pointer
                  rounded-full transition-all duration-300"
                  size={24}
                />
              </Link>
            ))}
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
};
