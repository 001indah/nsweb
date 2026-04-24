import React from 'react'
import { Menu, X, BookOpen, Users, Award, MessageSquare, GraduationCap, HelpCircle, Mail, Phone, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';


const index = () => {
    // return (
    //     <div>
    //         <div>footer</div>
    //     </div>
    // )
    return (
        <footer className="bg-red-950 text-white py-12">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <GraduationCap className="w-8 h-8" />
                            <span className="text-xl font-bold">New Solution</span>
                        </div>
                        <p className="text-gray-300">
                            Bimbingan belajar Di Srandakan
                        </p>
                    </div>

                    <div>
                        <h3 className="font-bold mb-4 text-yellow-400">Menu</h3>
                        <ul className="space-y-2">
                            <li><a href="#about" className="hover:text-yellow-300 transition-colors">Tentang</a></li>
                            <li><a href="#program" className="hover:text-yellow-300 transition-colors">Program</a></li>
                            <li><a href="#testimoni" className="hover:text-yellow-300 transition-colors">Testimoni</a></li>
                            <li><a href="#pengajar" className="hover:text-yellow-300 transition-colors">Pengajar</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold mb-4 text-yellow-400">Kontak</h3>
                        <ul className="space-y-2">
                            <li className="flex items-center gap-2">
                                <Phone className="w-4 h-4" />
                                <span>+62 812-3456-7890</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Mail className="w-4 h-4" />
                                <span>info@bimbelnewsolution.com</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <MapPin className="w-4 h-4 flex-shrink-0 mt-1" />
                                <span>Jl. Pendidikan No. 123, Yogyakarta</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold mb-4 text-yellow-400">Ikuti Kami</h3>
                        <div className="flex gap-4">
                            <a href="#" className="hover:text-yellow-300 transition-colors">
                                <Facebook className="w-6 h-6" />
                            </a>
                            <a href="#" className="hover:text-yellow-300 transition-colors">
                                <Instagram className="w-6 h-6" />
                            </a>
                            <a href="#" className="hover:text-yellow-300 transition-colors">
                                <Youtube className="w-6 h-6" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-red-800 pt-8 text-center text-gray-300">
                    <p>&copy; 2025 New Solution. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

export default index
