import React from 'react';
import santaData from '@/data/santa_data.json';

export const dynamic = 'force-dynamic';

export default function AdminPage() {
  const draw = santaData.draw;

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10 font-sans text-gray-800">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div>
            <div className="flex items-center gap-2">
              <svg className="w-6 h-6 text-[#911624]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="8" width="18" height="4" rx="1" />
                <path d="M12 8v13" />
                <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
                <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.5 4.5 0 0 1 12 7.5a4.5 4.5 0 0 1 4.5-4.5 2.5 2.5 0 0 1 0 5" />
              </svg>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                Panel Organizador • Santa Secreto 2026
              </h1>
            </div>
            <p className="text-sm text-gray-500 mt-1">
              Resultados oficiales del sorteo para los {draw.length} participantes.
            </p>
          </div>
          <span className="px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold text-xs border border-emerald-200">
            Sorteo Activo y Guardado
          </span>
        </header>

        {/* Draw Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="bg-[#122319] text-amber-200 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4 font-semibold">#</th>
                  <th className="px-6 py-4 font-semibold">Quién Regala (Giver)</th>
                  <th className="px-6 py-4 font-semibold">A Quién le Regala (Receiver)</th>
                  <th className="px-6 py-4 font-semibold">Regalo que Desea</th>
                  <th className="px-6 py-4 font-semibold">Foto Referencia</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {draw.map((item, idx) => (
                  <tr key={idx} className="hover:bg-amber-50/40 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-400">{idx + 1}</td>
                    <td className="px-6 py-4 font-bold text-gray-900">
                      {item.giverName}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2.5">
                        {item.receiverPhoto ? (
                          <img
                            src={item.receiverPhoto}
                            alt={item.receiverName}
                            className="w-8 h-8 rounded-full object-cover border border-amber-300 shadow-xs"
                          />
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-red-100 text-red-700 font-bold text-xs flex items-center justify-center border border-red-200">
                            {item.receiverName.charAt(0)}
                          </div>
                        )}
                        <span className="font-semibold text-xs text-red-700">
                          {item.receiverName}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 max-w-xs md:max-w-md text-gray-700">
                      <p className="line-clamp-2 hover:line-clamp-none transition-all cursor-pointer" title={item.receiverGift}>
                        {item.receiverGift}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      {item.receiverGiftImage ? (
                        <a
                          href={item.receiverGiftImage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block relative w-12 h-12 rounded-lg overflow-hidden border border-gray-200 hover:scale-110 transition-transform shadow-xs"
                          title="Ver imagen"
                        >
                          <img
                            src={item.receiverGiftImage}
                            alt="Ref"
                            className="w-full h-full object-cover"
                          />
                        </a>
                      ) : (
                        <span className="text-gray-400 text-xs italic">Sin foto</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 text-center text-xs text-gray-400">
          Amigo Secreto 2026 • Este panel es confidencial para el organizador.
        </div>
      </div>
    </div>
  );
}
