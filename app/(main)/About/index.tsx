import React from 'react'
import { Menu, X, BookOpen, Users, Award, MessageSquare, GraduationCap, HelpCircle, Mail, Phone, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';

const index = () => {
    // return (
    //     <div>
    //         <div>About</div>
    //     </div>
    // )
    return (
        <section id="about" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-red-950 mb-4">
                        Tentang Kami
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Bimbel Cerdas hadir untuk membantu siswa mencapai potensi terbaik mereka
                    </p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { icon: BookOpen, title: 'Kurikulum Terintegrasi', desc: 'Materi sesuai kurikulum nasional dan internasional' },
                        { icon: Users, title: 'Kelas Interaktif', desc: 'Pembelajaran dua arah dengan grup kecil' },
                        { icon: Award, title: 'Prestasi Terbukti', desc: 'Track record siswa lolos PTN favorit' }
                    ].map((item, idx) => (
                        <div key={idx} className="text-center p-6 rounded-xl hover:shadow-xl transition-shadow">
                            <item.icon className="w-16 h-16 mx-auto text-red-950 mb-4" />
                            <h3 className="text-xl font-bold text-red-950 mb-2">{item.title}</h3>
                            <p className="text-gray-600">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default index
