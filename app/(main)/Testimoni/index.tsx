"use client";
import React, { useState } from 'react';
import { Quote, Trophy, Star, ChevronLeft, ChevronRight, Play, GraduationCap } from 'lucide-react';
import Image from 'next/image';
// import bintang from '@/public/model.png';

const Testimoni = () => {
    // return (
    //     <div>
    //         Testimoni
    //     </div>
    // )
    const [activeIndex, setActiveIndex] = useState(0);

    const testimonials = [
        {
            name: 'Muhammad Faisal Fariz',
            program: 'IPB - Teknologi dan Manajemen Perikanan Budidaya',
            image: '/model.png', // ganti dengan path gambar
            text: 'Alhamdulillah, setelah belajar di Privat Al Faiz mulai bulan September 2022 saya mendapat ilmu baru, jadi kepada teman teman yang membutuhkan les online harus daftar di privat alfaiz, seruu guys can mengasanya gakkan nyesel dehh, kelas sebelah beneering tinggi jadi tidak akan buntu soal materi ataupun jurusan kuliah',
            university: 'IPB',
            achievement: 'SNBP 2023',
            rating: 5,
            // video: true
            video: false
        },
        {
            name: 'Faiza Ellafisya',
            program: 'IPB - Ilmu Gizi',
            image: '/model.png',
            text: 'Privat Al faiz, baik dari kelas-kelasnya maupun youtubenya sangat amat membantu aku dalam mengagar cita-citaku untuk masuk perguruan tinggi impianku, sebelum kuen ya lebih 2-3 bulan aku belajar untuk SNBT kemarin benaran ngandelin Privat Al Faiz.Mulai ngeper materi SNBT, semua fasillitas yang disediakan bener-bener ngebantu aku banget buat belajar lebih yakin lagi. Mulai dari semua video pembelajaran yang udh terstruktur, soal prediksi yang super latest2nya, benerin minpri sana sini juga aku dapetin waktu tes UTBK kemarin. Dan Alhamdulillah aku LOLOS DAN KETERIMA di PTN impian aku. Aku sangat rekomendasiin Privat al Faiz sebagai teman buat berjuang kamu dapetin PTN impian.',
            university: 'IPB',
            achievement: 'SNBP 2023',
            rating: 5,
            video: false
        },
        {
            name: 'Hafidz Afif',
            program: 'Undip - Hubungan Internasional',
            image: '/model.png',
            text: 'KEREN BANGET, aku tim yg berjuang dari nilai TQ 300an bekiat Privat Al Faiz perlahan tahan nilaiaku naik, dan terakhhir hampir nyentuh 650an, that\'s impressive. Semoga semua tim PAF sehat sehat selalu yaaa, semoga makin sukses kedepannya!',
            university: 'UNDIP',
            achievement: 'SNBP 2023',
            rating: 5,
            video: false
        }
    ];

    const nextSlide = () => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevSlide = () => {
        setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    return (
        <section id="testimoni" className="relative py-20 bg-gradient-to-b from-white via-red-50/30 to-white overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-20 left-10 w-72 h-72 bg-yellow-400/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-red-500/5 rounded-full blur-3xl"></div>
            </div>

            <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 bg-red-100 text-red-950 rounded-full px-6 py-2 mb-4">
                        <Trophy className="w-5 h-5 text-red-700" />
                        <span className="font-semibold text-sm">Success Stories</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-red-950 mb-4">
                        Kata Mereka Tentang <span className="text-yellow-600">Privat Al Faiz</span>
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Berbagai kisah sukses alumni Privat Al Faiz yang berhasil meraih kampus impian
                    </p>
                </div>

                {/* Main Carousel */}
                <div className="relative max-w-6xl mx-auto">
                    <div className="relative overflow-hidden">
                        {/* Cards Container */}
                        <div
                            className="flex transition-transform duration-500 ease-out"
                            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
                        >
                            {testimonials.map((item, idx) => (
                                <div
                                    key={idx}
                                    className="w-full flex-shrink-0 px-4"
                                >
                                    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-red-100 hover:shadow-red-200/50 transition-all duration-300">
                                        <div className="grid md:grid-cols-5 gap-0">
                                            {/* Left - Image Side */}
                                            <div className="md:col-span-2 relative bg-gradient-to-br from-red-950 to-red-800 p-8 flex flex-col justify-between min-h-[400px]">
                                                {/* Trophy Badge */}
                                                <div className="relative">
                                                    <div className="absolute -top-4 -left-4">
                                                        <div className="bg-yellow-400 rounded-2xl p-3 shadow-xl animate-bounce-slow">
                                                            <Trophy className="w-8 h-8 text-red-950" />
                                                        </div>
                                                    </div>

                                                    {/* University Badge */}
                                                    <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md rounded-full px-4 py-2 border border-white/30">
                                                        <GraduationCap className="w-5 h-5 text-yellow-400" />
                                                        <span className="text-white font-bold text-sm">{item.university}</span>
                                                    </div>
                                                </div>

                                                {/* Student Image */}
                                                <div className="flex-1 flex items-center justify-center py-6">
                                                    <div className="relative">
                                                        <div className="w-72 h-72 rounded-3xl overflow-hidden border-4 border-white/30 shadow-2xl">
                                                            {/* <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                                                                <span className="text-gray-500 text-sm">Photo</span>
                                                            </div> */}
                                                            <Image
                                                                src={item.image}
                                                                alt={item.name}
                                                                width={600}
                                                                height={600}
                                                                className="w-full h-full object-cover"
                                                            />

                                                        </div>
                                                        {item.video && (
                                                            <div className="absolute inset-0 flex items-center justify-center">
                                                                <div className="bg-white/90 rounded-full p-4 shadow-xl cursor-pointer hover:scale-110 transition-transform">
                                                                    <Play className="w-8 h-8 text-red-950 fill-red-950" />
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>

                                                {/* Achievement Badge */}
                                                <div className="text-center">
                                                    <div className="inline-block bg-yellow-400 rounded-2xl px-6 py-3 shadow-xl">
                                                        <div className="text-red-950 font-bold text-lg">{item.achievement}</div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Right - Content Side */}
                                            <div className="md:col-span-3 p-8 md:p-10 flex flex-col">
                                                {/* Quote Icon */}
                                                <div className="mb-6">
                                                    <Quote className="w-12 h-12 text-red-200" />
                                                </div>

                                                {/* Program Badge */}
                                                <div className="inline-flex items-center gap-2 bg-red-50 rounded-full px-4 py-2 mb-6 self-start">
                                                    <Trophy className="w-4 h-4 text-red-700" />
                                                    <span className="text-red-950 font-semibold text-sm">{item.program}</span>
                                                </div>

                                                {/* Testimonial Text */}
                                                <div className="flex-1 mb-6">
                                                    <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                                                        {item.text}
                                                    </p>
                                                </div>

                                                {/* Bottom - Name & Rating */}
                                                <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                                                    <div>
                                                        <h4 className="text-xl font-bold text-red-950">{item.name}</h4>
                                                        <p className="text-sm text-gray-500">Alumni Privat Al Faiz</p>
                                                    </div>
                                                    <div className="flex gap-1">
                                                        {[...Array(item.rating)].map((_, i) => (
                                                            <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Buttons */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white rounded-full p-3 shadow-xl hover:bg-red-50 transition-all z-10 group"
                    >
                        <ChevronLeft className="w-6 h-6 text-red-950 group-hover:scale-110 transition-transform" />
                    </button>
                    <button
                        onClick={nextSlide}
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white rounded-full p-3 shadow-xl hover:bg-red-50 transition-all z-10 group"
                    >
                        <ChevronRight className="w-6 h-6 text-red-950 group-hover:scale-110 transition-transform" />
                    </button>
                </div>

                {/* Dots Indicator */}
                <div className="flex justify-center gap-3 mt-12">
                    {testimonials.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setActiveIndex(idx)}
                            className={`transition-all duration-300 rounded-full ${idx === activeIndex
                                ? 'w-12 h-3 bg-red-950'
                                : 'w-3 h-3 bg-gray-300 hover:bg-red-300'
                                }`}
                        />
                    ))}
                </div>

                {/* Stats Bar */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto">
                    {[
                        { value: '500+', label: 'Siswa Lolos PTN' },
                        { value: '95%', label: 'Tingkat Kelulusan' },
                        { value: '50+', label: 'Kampus Tujuan' },
                        { value: '4.9/5', label: 'Rating Alumni' }
                    ].map((stat, idx) => (
                        <div key={idx} className="text-center p-6 bg-gradient-to-br from-red-50 to-yellow-50 rounded-2xl border border-red-100">
                            <div className="text-3xl font-bold text-red-950 mb-2">{stat.value}</div>
                            <div className="text-sm text-gray-600">{stat.label}</div>
                        </div>
                    ))}
                </div>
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

export default Testimoni
