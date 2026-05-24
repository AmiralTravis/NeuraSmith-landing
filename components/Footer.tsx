"use client";

import Link from "next/link";
import Image from "next/image";
import {
  FaDiscord,
  // FaFacebook,
  // FaInstagram,
  FaLinkedin,
} from "react-icons/fa6";

import { FaXTwitter } from "react-icons/fa6";

import { Mail } from "lucide-react";


const socialLinks = [
  // {
  //   label: "Instagram",
  //   href: "https://instagram.com/PLACEHOLDER",
  //   icon: <FaInstagram className="w-5 h-5" />,
  // },
  // {
  //   label: "Facebook",
  //   href: "https://facebook.com/PLACEHOLDER",
  //   icon: <FaFacebook className="w-5 h-5" />,
  // },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/neurasmith",
    icon: <FaLinkedin className="w-5 h-5" />,
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/NeuraSmith",
    icon: <FaXTwitter className="w-5 h-5" />,
  },
  {
    label: "Discord",
    href: "https://discord.gg/HTA67m9yb6",
    icon: <FaDiscord className="w-5 h-5" />,
  },
  {
    label: "Email",
    href: "mailto:neurasmith.supp@gmail.com",
    icon: <Mail className="w-5 h-5" />,
  },
];

const footerNav = [
  {
    heading: "Product",
    links: [
      { label: "How It Works", href: "#how-it-works" },
      { label: "Demo", href: "#demo" },
      { label: "Features", href: "#roadmap" },
      { label: "Roadmap", href: "#roadmap" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "#intro" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand column */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              {/* <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                <span className="text-white text-xs font-bold">N</span>
              </div>
              <span className="font-bold text-white text-lg tracking-tight">
                NeuraSmith
              </span> */}

              {/* <Image
                src="/logo.svg"
                alt="NeuraSmith logo"
                width={32}
                height={32}
                className="rounded-lg"
                /> */}
                <img src="/logo.svg" alt="Logo" className="h-20 w-auto mb-0.5" />

            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-6">
              AgentOS is a deterministic customer support automation platform.
              AI handles language. Software handles logic. Every decision is
              traceable, auditable, and reliable.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {footerNav.map((col) => (
            <div key={col.heading}>
              <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">
                {col.heading}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        if (link.href.startsWith("#")) {
                          e.preventDefault();
                          const id = link.href.replace("#", "");
                          document
                            .getElementById(id)
                            ?.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} NeuraSmith. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Built on software, not hope.
          </p>
        </div>
      </div>
    </footer>
  );
}