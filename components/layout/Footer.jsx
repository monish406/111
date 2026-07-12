import Link from "next/link";
import { Code2, Facebook, Twitter, Linkedin, Github } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark text-gray-300">
      <div className="container-custom py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 font-bold text-xl text-white mb-4">
            <Code2 className="text-primary-light" size={24} />
            NexoraTech
          </div>
          <p className="text-sm text-gray-400">
            Building reliable software products, cloud platforms, and digital
            experiences for businesses across the globe.
          </p>
          <div className="flex gap-4 mt-5">
            <Facebook size={18} className="hover:text-primary-light cursor-pointer" />
            <Twitter size={18} className="hover:text-primary-light cursor-pointer" />
            <Linkedin size={18} className="hover:text-primary-light cursor-pointer" />
            <Github size={18} className="hover:text-primary-light cursor-pointer" />
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-primary-light">About Us</Link></li>
            <li><Link href="/careers" className="hover:text-primary-light">Careers</Link></li>
            <li><Link href="/blog" className="hover:text-primary-light">Blog</Link></li>
            <li><Link href="/contact" className="hover:text-primary-light">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/services#web-development" className="hover:text-primary-light">Web Development</Link></li>
            <li><Link href="/services#mobile-apps" className="hover:text-primary-light">Mobile Apps</Link></li>
            <li><Link href="/services#cloud" className="hover:text-primary-light">Cloud Solutions</Link></li>
            <li><Link href="/services#ai-ml" className="hover:text-primary-light">AI &amp; Machine Learning</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>123 Tech Park, Sector 21</li>
            <li>Mumbai, Maharashtra, India</li>
            <li>info@nexoratech.com</li>
            <li>+91 98765 43210</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-sm text-gray-500">
        © {year} NexoraTech Solutions. All rights reserved.
      </div>
    </footer>
  );
}
