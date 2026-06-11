import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar.jsx';

export default function Home() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [operator, setOperator] = useState(null);

  const operatorData = {
    '081': { name: 'XL', logo: '🌐' },
    '082': { name: 'Telkomsel', logo: '🔴' },
    '085': { name: 'Indosat', logo: '🟡' },
  };

  const handleInputChange = (e) => {
    let value = e.target.value;

    if (value.startsWith('628')) {
      value = '08' + value.slice(3);
    }
    
    setPhoneNumber(value);
  };

  useEffect(() => {
    const prefix = phoneNumber.substring(0, 3);
    setOperator(operatorData[prefix] || null);
  }, [phoneNumber]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md border">
        <h2 className="text-xl font-bold mb-4">Isi Paket Data</h2>
        
        <div className="flex items-center gap-2">
          <input 
            type="number" 
            value={phoneNumber}
            onChange={handleInputChange}
            placeholder="Contoh: 081xxxxxxxxx"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
          
          {operator && (
            <div className="p-3 bg-gray-100 rounded-lg font-bold flex items-center gap-2">
              <span>{operator.logo}</span>
              <span>{operator.name}</span>
            </div>
          )}
        </div>

        {!operator && phoneNumber.length >= 3 && (
          <p className="text-red-500 text-sm mt-2">Operator tidak dikenali</p>
        )}
      </main>
    </div>
  );
}