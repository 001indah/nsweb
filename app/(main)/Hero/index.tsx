
// import React from 'react';
// import { Award } from 'lucide-react';
// import hero_group from '@/public/hero1.png';
// import Image from 'next/image';

// export default function Hero() {
//     return (
//         <section
//             id="hero"
//             className="min-h-screen bg-[linear-gradient(to_bottom,#a00014,#5a0000)] py-16 flex items-center"
//         >
//             <div className="container mx-auto px-4 text-white">
//                 <div className="grid md:grid-cols-2 gap-12 items-center">
//                     {/* LEFT TEXT */}
//                     <div className="space-y-6">
//                         <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
//                             BELAJAR NYAMAN<br />
//                             <span className="text-yellow-400">PRESTASI MENGESANKAN</span>
//                         </h1>

//                         <p className="text-lg opacity-90 max-w-md">
//                             Bareng super teacher dan teman ambis untuk berjuang meraih impian
//                         </p>

//                         <button className="bg-yellow-400 text-red-900 px-8 py-3 rounded-full font-bold text-lg shadow-xl hover:bg-yellow-300 transition-all">
//                             Lihat Paket Belajar!
//                         </button>

//                         {/* STATS */}
//                         <div className="flex gap-6 pt-6">
//                             <div className="text-center">
//                                 <div className="text-3xl font-bold">2.22Jt+</div>
//                                 <div className="text-sm opacity-90">Subscribers</div>
//                             </div>
//                             <div className="text-center">
//                                 <div className="text-3xl font-bold">886K+</div>
//                                 <div className="text-sm opacity-90">Followers</div>
//                             </div>
//                             <div className="text-center">
//                                 <div className="text-3xl font-bold">466K+</div>
//                                 <div className="text-sm opacity-90">Followers</div>
//                             </div>
//                             <div className="text-center">
//                                 <div className="text-3xl font-bold">247K+</div>
//                                 <div className="text-sm opacity-90">Followers</div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* RIGHT IMAGE GROUP */}
//                     <div className="relative flex justify-center">
//                         <div className="bg-white/10 backdrop-blur-md rounded-3xl p-4 shadow-2xl border border-white/20">
//                             <Image
//                                 src={hero_group} /* ganti dengan gambar yang kamu miliki */
//                                 alt="Super Teacher & Students"
//                                 className="rounded-xl w-full h-auto"
//                             />
//                         </div>

//                         <div className="absolute -bottom-6 -left-6 bg-yellow-400 rounded-2xl p-5 shadow-xl">
//                             <Award className="w-12 h-12 text-red-900" />
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }
"use client";
import React from 'react';
import { Award, TrendingUp, Users, Trophy, Sparkles } from 'lucide-react';
import hero_group from '@/public/hero1.png';
import Image from 'next/image';

export default function Hero() {
    return (
        <section
            id="hero"
            className="relative min-h-screen bg-gradient-to-br from-red-950 via-red-900 to-red-800 overflow-hidden"
        >
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl animate-pulse delay-700"></div>
                <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-red-700/20 rounded-full blur-2xl"></div>
            </div>

            <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-16 ">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-[calc(100vh-8rem)]">

                    {/* LEFT CONTENT */}
                    <div className="space-y-6 sm:space-y-8 text-center lg:text-left order-2 lg:order-1">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 bg-yellow-400/20 backdrop-blur-sm border border-yellow-400/30 rounded-full px-4 sm:px-6 py-2 sm:py-3">
                            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400" />
                            <span className="text-yellow-400 font-semibold text-xs sm:text-sm">
                                Platform Bimbel Terpercaya #1
                            </span>
                        </div>

                        {/* Main Heading */}
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-6xl font-extrabold leading-tight text-white">
                            BELAJAR <span className="text-yellow-400">NYAMAN</span>
                            <br />
                            PRESTASI <span className="bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent">MENGESANKAN</span>
                        </h1>

                        {/* Description */}
                        <p className="text-base sm:text-lg lg:text-xl text-white/90 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                            Bareng <span className="font-bold text-yellow-400">super teacher</span> dan teman ambis untuk berjuang meraih impian bersama! 🎯
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
                            <button className="group bg-yellow-400 text-red-950 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg shadow-2xl hover:shadow-yellow-400/50 hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2">
                                Lihat Paket Belajar!
                                <TrendingUp className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-base sm:text-lg hover:bg-white/20 transition-all duration-300">
                                Konsultasi Gratis
                            </button>
                        </div>

                        {/* STATS - Responsive Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 pt-6 sm:pt-8">
                            {[
                                { icon: Users, value: '2.22Jt+', label: 'Subscribers', color: 'text-yellow-400' },
                                { icon: Trophy, value: '886K+', label: 'Followers IG', color: 'text-pink-400' },
                                { icon: Users, value: '466K+', label: 'Followers TT', color: 'text-blue-400' },
                                { icon: Award, value: '247K+', label: 'Followers FB', color: 'text-indigo-400' }
                            ].map((stat, idx) => (
                                <div
                                    key={idx}
                                    className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105"
                                >
                                    <stat.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${stat.color} mb-2 mx-auto lg:mx-0`} />
                                    <div className={`text-xl sm:text-2xl lg:text-3xl font-bold ${stat.color}`}>
                                        {stat.value}
                                    </div>
                                    <div className="text-xs sm:text-sm text-white/80 mt-1">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT IMAGE */}
                    <div className="relative flex justify-center items-center order-1 lg:order-2">
                        {/* Decorative Circles */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 bg-yellow-400/5 rounded-full blur-2xl animate-pulse"></div>
                        </div>

                        {/* Main Image Container */}
                        <div className="relative z-10 group">
                            <div className="relative bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-md rounded-3xl p-3 sm:p-4 lg:p-6 shadow-2xl border border-white/30 transform transition-all duration-500 group-hover:scale-105">
                                {/* Glow Effect */}
                                <div className="absolute -inset-2 bg-gradient-to-r from-yellow-400/20 to-red-400/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                <div className="relative rounded-2xl overflow-hidden">
                                    <Image
                                        src={hero_group}
                                        alt="Super Teacher & Students"
                                        className="rounded-2xl w-full h-auto object-cover"
                                        priority
                                    />
                                    {/* Overlay Gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-red-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                </div>
                            </div>

                            {/* Floating Badge */}
                            <div className="absolute -bottom-4 sm:-bottom-6 -left-4 sm:-left-6 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl border-4 border-white/20 animate-bounce-slow">
                                <Award className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-red-950" />
                            </div>

                            {/* Floating Stats Badge */}
                            <div className="absolute -top-4 sm:-top-6 -right-4 sm:-right-6 bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-3xl p-3 sm:p-4 shadow-2xl border border-red-200 hidden sm:block">
                                <div className="flex items-center gap-2 sm:gap-3">
                                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-red-500 to-red-700 rounded-xl flex items-center justify-center">
                                        <Trophy className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400" />
                                    </div>
                                    <div>
                                        <div className="text-xl sm:text-2xl font-bold text-red-950">95%</div>
                                        <div className="text-xs sm:text-sm text-gray-600">Lulus PTN</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Wave Decoration */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-auto">
                    <path
                        fill="#ffffff"
                        fillOpacity="0.1"
                        d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
                    ></path>
                </svg>
            </div>

            <style jsx>{`
                @keyframes bounce-slow {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }
                .animate-bounce-slow {
                    animation: bounce-slow 3s ease-in-out infinite;
                }
            `}</style>
        </section>
    );
}