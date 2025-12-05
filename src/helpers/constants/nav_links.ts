import { Home, ChartArea, DollarSign, User, Info, BookOpen } from "lucide-react";

import { FaXTwitter, FaInstagram, FaWhatsapp} from "react-icons/fa6";
import { SlSocialFacebook } from "react-icons/sl";

export type NavLink = {
    name: string;
    href: string;
    icon: React.ComponentType<any>;
    children?: Omit<NavLink, 'icon' | 'children'>[];
};

export const navLinks: NavLink[] = [
    {
        name: "Home",
        href: "/",
        icon: Home,
    },
    {
        name: "Features",
        href: "#",
        icon: ChartArea,
        children: [
            { name: "Trade Journal", href: "/features/journal" },
            { name: "Backtesting", href: "/backtesting" },
            { name: "Performance Analytics", href: "/features/analytics" },
        ]
    },
    {
        name: "Pricing",
        href: "/pricing",
        icon: DollarSign,
    },
    {
        name: "Brokers",
        href: "#",
        icon: User,
        children: [
            { name: "Zerodha", href: "/brokers/zerodha" },
            { name: "Upstox", href: "/brokers/upstox" },
            { name: "Angel One", href: "/brokers/angelone" },
            { name: "View All", href: "/brokers" },
        ]
    },
    {
        name: "About Us",
        href: "/about-us",
        icon: Info
    },
    {
        name: "Blog",
        href: "/blog",
        icon: BookOpen,
    },
];


export const FooterLinks = [
    {
        name: "Home",
        href: "/",
    },
    {
        name: "Backtesting",
        href: "/backtesting",
    },
    {
        name: "Pricing",
        href: "/pricing",
    },
    {
        name: "Contact Us",
        href: "/contact",
    },
    {
        name: "Brokers",
        href: "/brokers",
    },
    {
        name: "About Us",
        href: "/about-us",
    },
    {
        name: "Blog",
        href: "/blog",
    }
]

export const socialLinks = [
    {
        name: "Instagram",
        href: "https://www.instagram.com/projournx/",
        icons: FaInstagram
    },
    {
        name: "Facebook",
        href: "https://www.facebook.com/projournx",
        icons: SlSocialFacebook
    },
    {
        name: "XTwitter",
        href: "https://twitter.com/projournx",
        icons: FaXTwitter
    },
    {
        name: "Whatsapp",
        href: "https://wa.me/+919876543210",
        icons: FaWhatsapp
    }
]
