import React from 'react';
import {
    FaFacebookF,
    FaTwitter,
    FaInstagram,
    FaLinkedin
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Assets from './Assets/assets';


const Footer = () => {
    const socialIcons = [FaFacebookF, FaTwitter, FaInstagram, FaLinkedin];
    return (
        <footer className="bg-gray-800 text-white py-8">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">

                <div>
                    <img src={Assets.Logo} alt="" />
                    <p className="text-gray-300">
                        Bringing you the best content and services for all your needs.
                    </p>
                </div>

                {/* Navigation Links */}
                <div>
                    <h3 className="text-xl font-semibold mb-3">Company</h3>
                    <ul className="space-y-2 text-gray-300">
                        <li><Link to="/" className="hover:underline">Home</Link></li>
                        <li><Link to="/products" className="hover:underline">Products</Link></li>
                    </ul>
                </div>

                {/* Support Links */}
                <div>
                    <h3 className="text-xl font-semibold mb-3">Support</h3>
                    <ul className="space-y-2 text-gray-300">
                        <li><Link to="#" className="hover:underline">Help Center</Link></li>
                        <li><Link to="#" className="hover:underline">Privacy Policy</Link></li>
                        <li><Link to="#" className="hover:underline">Terms of Service</Link></li>
                    </ul>
                </div>

                {/* Social Media */}
                <div>
                    <h3 className="text-xl font-semibold mb-3">Follow Us</h3>
                    <div className="flex space-x-4">
                        {socialIcons.map((Icon, idx) => (
                            <Icon key={idx} className="text-2xl hover:text-gray-400 transition" />
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-8 border-t border-gray-700 pt-4 text-center text-gray-400 text-sm">
                © {new Date().getFullYear()} YourBrand. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
