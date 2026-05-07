import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Inventory() {
  const [inventory, setInventory] = useState([]);
  useEffect(() => { api.get('/inventory').then(r => setInventory(r.data)); }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Inventory</h1>
      <div className="bg-[#1e293b] border border-[#334155] rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-[#0f172a] text-slate-400">
            <tr>
              {['Item', 'Category', 'Quantity', 'Unit', 'Status'].map(h => (
                <th key={h} className="px-5 py-3 text-left font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {inventory.map(item => (
              <tr key={item.id} className="border-t border-[#334155] hover:bg-[#334155]/30">
                <td className="px-5 py-3 text-white font-medium">{item.item_name}</td>
                <td className="px-5 py-3 text-slate-300">{item.category}</td>
                <td className="px-5 py-3 text-white font-bold">{item.quantity}</td>
                <td className="px-5 py-3 text-slate-400">{item.unit}</td>
                <td className="px-5 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs ${item.quantity <= item.min_threshold ? 'bg-red-600/20 text-red-400' : 'bg-emerald-600/20 text-emerald-400'}`}>
                    {item.quantity <= item.min_threshold ? 'Low Stock' : 'In Stock'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}