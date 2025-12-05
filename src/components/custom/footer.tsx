import React from "react";

import Link from "next/link";
import { FooterLinks, socialLinks } from "@/helpers/constants";
import { Mail, MoveRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="flex flex-col" id="footer">
      <div className="flex gap-4 justify-between flex-wrap p-8">
        <div className="flex flex-col gap-4 max-w-[420px]">
          <Link href={"/"} className="flex-shrink-0">
            <img
              src="/images/logo3.png"
              alt="ProJournX Logo"
              className="w-44 xl:w-48"
            />
          </Link>
          <p>
            India's No1 Trading Journal Platform. To trace all your trades in
            one place.
          </p>
        </div>
        <div className="flex flex-row-reverse md:flex-row justify-between md:justify-start lg:justify-between gap-4 w-full md:min-w-[420px] md:max-w-[420px]">
          <div className="flex flex-col gap-2">
            <h3 className="border-bottom-raised before:bg-red-100 font-bold py-1 text-2xl">
              Contacts
            </h3>
            <span>info@projournx.com</span>
            <span>+91 9876543210</span>
          </div>
          <div>
            <h3 className="border-bottom-raised before:bg-red-100 before:w-full font-bold py-1 text-2xl">
              Links
            </h3>
            <ul className="flex gap-4 my-2 flex-col">
              {FooterLinks.map((link, _index) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:underline">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-4 max-w-[420px]">
          <h3 className="border-bottom-raised before:bg-red-100 font-bold py-1 text-2xl">
            Newsletter
          </h3>
          <div className="flex gap-2 justify-between items-center border-b-2 border-white/10 pb-2">
            <Mail />
            <input type="text" placeholder="Enter your email" className="flex-1 bg-transparent outline-none focus:outline-none" />
            <button type="button"><MoveRight /></button>
          </div>
          <ul className="flex gap-4 my-2">
            {socialLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="bg-white text-black p-2 rounded-full hover:scale-110 transition-transform flex items-center justify-center">
                  <link.icons className="inline" />
                </Link>
              </li>
            ))}
          </ul>
          <span>
            {/* Charts are powered by{" "}
            <Link href="https://www.tradingview.com/" className="text-blue-400 hover:underline">TradingView</Link> */}
          </span>
        </div>
      </div>
      <div className="border-t border-gray-200 py-4 text-center flex justify-between px-2 md:px-4 lg:px-10">
        <span className="text-sm text-left">
          &copy; {new Date().getFullYear()} ProJournX. All rights reserved.
        </span>
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 text-sm">
          <Link href="/terms-and-conditions" className="ml-4 hover:underline">
            Terms and Conditions
          </Link>
          <Link href="/privacy-policy" className="hover:underline">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
