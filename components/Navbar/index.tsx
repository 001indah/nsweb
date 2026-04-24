// import React from 'react'
"use client";
import { Menu, X, BookOpen, Users, Award, MessageSquare, GraduationCap, HelpCircle, Mail, Phone, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';
import React, { useState } from 'react';
import logo1 from '@/public/logo.png';
import Image from 'next/image';

// const index = () => {
// return (
//     <div>
//         <div className='flex justify-between items-center bg-blue-400 text-xl text-white font-bold p-2 px-6'>
//             <div>header</div>
//         </div>
//     </div>
// )
const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        { name: 'Home', href: '#hero' },
        { name: 'Tentang', href: '#about' },
        { name: 'Program', href: '#program' },
        { name: 'Testimoni', href: '#testimoni' },
        { name: 'Pengajar', href: '#pengajar' },
        { name: 'FAQ', href: '#faq' },
    ];

    return (
        <header className="bg-red-950 text-white sticky top-0 z-50 shadow-lg">
            <nav className="container mx-auto px-4 py-4">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        {/* <GraduationCap className="w-8 h-8" /> */}
                        {/* <img src={logo} alt="Logo" className="w-8 h-8" /> */}
                        <Image src={logo1} alt="Logo" className="h-11 w-full rounded-lg" />
                        {/* <span className="text-xl font-bold">New Solution</span> */}
                    </div>

                    {/* Desktop Navigation */}
                    <ul className="hidden md:flex gap-8 items-center">
                        {navItems.map((item) => (
                            <li key={item.name}>
                                <a
                                    href={item.href}
                                    className="hover:text-yellow-300 transition-colors duration-300"
                                >
                                    {item.name}
                                </a>
                            </li>
                        ))}
                        <li>
                            <button className="bg-yellow-500 text-red-950 px-6 py-2 rounded-full font-semibold hover:bg-yellow-400 transition-all">
                                Daftar Sekarang
                            </button>
                        </li>
                    </ul>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <ul className="md:hidden mt-4 space-y-4 pb-4">
                        {navItems.map((item) => (
                            <li key={item.name}>
                                <a
                                    href={item.href}
                                    className="block hover:text-yellow-300 transition-colors"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {item.name}
                                </a>
                            </li>
                        ))}
                        <li>
                            <button className="w-full bg-yellow-500 text-red-950 px-6 py-2 rounded-full font-semibold hover:bg-yellow-400 transition-all">
                                Daftar Sekarang
                            </button>
                        </li>
                    </ul>
                )}
            </nav>
        </header>
    );
}

export default Header
