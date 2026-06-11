import Navbar from '../components/Navbar.jsx'

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-4xl mx-auto p-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-6">
            Tentang <span className="text-blue-600">CuanBot.ID</span>
          </h1>
          
          <p className="text-lg text-gray-600 mb-6 leading-relaxed">
            Selamat datang di <strong>CuanBot.ID</strong>, platform digital terpercaya yang berkomitmen 
            memberikan kemudahan akses layanan telekomunikasi dengan harga paling kompetitif. 
            Kami hadir untuk menjawab kebutuhan konektivitas Anda melalui paket data yang 
            murah, cepat, dan transparan.
          </p>

          <div className="grid md:grid-cols-2 gap-6 my-8">
            <div className="p-6 bg-blue-50 rounded-xl border border-blue-100">
              <h3 className="font-bold text-blue-800 text-lg mb-2">Kenapa Pilih Kami?</h3>
              <ul className="text-gray-700 space-y-2">
                <li>✅ Harga grosir untuk semua operator</li>
                <li>✅ Proses otomatis 24/7</li>
                <li>✅ Transaksi instan & aman</li>
              </ul>
            </div>
            
            <div className="p-6 bg-green-50 rounded-xl border border-green-100">
              <h3 className="font-bold text-green-800 text-lg mb-2">Visi Kami</h3>
              <p className="text-gray-700">
                Menjadi mitra digital nomor satu bagi pengguna yang mengutamakan efisiensi 
                biaya tanpa mengorbankan kualitas kecepatan internet.
              </p>
            </div>
          </div>

          <p className="text-sm text-gray-500 italic">
            "Bersama CuanBot.ID, rasakan pengalaman isi ulang paket data semudah satu klik."
          </p>
        </div>
      </main>
    </div>
  )
}