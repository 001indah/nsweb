import React from 'react'

const index = () => {
    // return (
    //     <div>
    //         Program
    //     </div>
    // )
    // const Program = () => {
    const programs = [
        { name: 'SD', desc: 'Kelas 4-6', price: 'Rp 120.000/bulan' },
        { name: 'SMP', desc: 'Kelas 7-9', price: 'Rp 135.000/bulan' },
        { name: 'SMA', desc: 'Kelas 10-12', price: 'Rp 150.000/bulan' },
        { name: 'UTBK', desc: 'Persiapan PTN', price: 'Rp 150.000/bulan' }
    ];

    return (
        <section id="program" className="py-20 bg-gradient-to-br from-red-50 to-yellow-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-red-950 mb-4">
                        Program Belajar
                    </h2>
                    <p className="text-gray-600">Pilih program sesuai kebutuhan Anda</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {programs.map((program, idx) => (
                        <div key={idx} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2">
                            <h3 className="text-2xl font-bold text-red-950 mb-2">{program.name}</h3>
                            <p className="text-gray-600 mb-4">{program.desc}</p>
                            <p className="text-xl font-bold text-yellow-600 mb-4">{program.price}</p>
                            <button className="w-full bg-red-950 text-white py-2 rounded-full hover:bg-red-900 transition-all">
                                Daftar
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
// }

export default index
