import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar.jsx';

function Contact() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("complaints");
    if (saved) setMessages(JSON.parse(saved));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newComplaint = {
      id: Date.now(),
      nama: formData.get("namaLengkap"),
      isi: formData.get("isiPesan"),
    };

    const updated = [...messages, newComplaint];
    setMessages(updated);
    localStorage.setItem("complaints", JSON.stringify(updated));
    e.target.reset();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4">Ajukan Komplain</h2>
        
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border space-y-4">
          <input 
            type="text" name="namaLengkap" placeholder="Nama Lengkap" required
            className="w-full p-2 border rounded"
          />
          <textarea 
            name="isiPesan" placeholder="Tuliskan keluhan atau request produk Anda..." required
            className="w-full p-2 border rounded h-32"
          />
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
            Kirim Pesan
          </button>
        </form>

        <div className="mt-10">
          <h3 className="text-xl font-bold mb-4">Daftar Komplain Anda</h3>
          <div className="space-y-4">
            {messages.length === 0 && <p className="text-gray-500">Belum ada pesan.</p>}
            {messages.map((msg) => (
              <div key={msg.id} className="bg-white p-4 rounded border-l-4 border-blue-500 shadow-sm">
                <p className="font-bold text-blue-700">{msg.nama}</p>
                <p className="text-gray-700">{msg.isi}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;