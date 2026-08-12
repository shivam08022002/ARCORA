'use client';

import { useState } from 'react';

const mockInquiries = [
  {
    id: '1',
    name: 'Eleanor Vance',
    email: 'eleanor@vance-holdings.com',
    phone: '+1 (415) 890-1234',
    category: 'residential',
    date: 'August 12, 2026',
    read: false,
    message: 'We are seeking an architectural practice for a coastal cliffside pavilion in Carmel-by-the-Sea. Approximately 4,500 sq ft with an emphasis on passive cooling and raw timber.',
  },
  {
    id: '2',
    name: 'Hiroshi Tanaka',
    email: 'h.tanaka@mori-dev.co.jp',
    phone: '+81 3 5555 0188',
    category: 'commercial',
    date: 'August 10, 2026',
    read: true,
    message: 'Requesting RFP documents for a 30-storey wooden hybrid tower in Osaka CBD. High interest in your diagrid structure methodology.',
  },
  {
    id: '3',
    name: 'Carlos Mendoza',
    email: 'cmendoza@valle-resorts.mx',
    phone: '+52 55 1234 5678',
    category: 'commercial',
    date: 'August 05, 2026',
    read: true,
    message: 'Inquiring about phase 2 extension of eco-resort cabins in Valle de Bravo following your work on Cloud Terrace Hotel.',
  },
];

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState(mockInquiries);
  const [selectedId, setSelectedId] = useState<string | null>('1');

  const selected = inquiries.find(i => i.id === selectedId);

  const toggleRead = (id: string) => {
    setInquiries(inquiries.map(i => i.id === id ? { ...i, read: !i.read } : i));
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-zinc-800 pb-6">
        <h1 className="text-xl font-bold text-white tracking-wider">INQUIRIES INBOX</h1>
        <p className="text-zinc-500 text-xs mt-1">Client leads, commission requests, and project contact forms</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Inbox list */}
        <div className="lg:col-span-5 bg-[#141414] border border-zinc-800 divide-y divide-zinc-800">
          {inquiries.map((inq) => (
            <div
              key={inq.id}
              onClick={() => setSelectedId(inq.id)}
              className={`p-4 cursor-pointer transition-colors ${
                selectedId === inq.id ? 'bg-zinc-900 border-l-2 border-white' : 'hover:bg-zinc-900/50'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`font-bold text-xs ${inq.read ? 'text-zinc-400' : 'text-white'}`}>
                  {inq.name}
                </span>
                <span className="text-[10px] text-zinc-500 font-mono">{inq.date}</span>
              </div>
              <p className="text-xs text-zinc-400 font-mono mb-2 capitalize">{inq.category} Commission</p>
              <p className="text-[11px] text-zinc-500 line-clamp-2 leading-relaxed">{inq.message}</p>
            </div>
          ))}
        </div>

        {/* Selected Inquiry Detail */}
        <div className="lg:col-span-7 bg-[#141414] border border-zinc-800 p-6 flex flex-col justify-between">
          {selected ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-white">{selected.name}</h2>
                  <p className="text-xs text-zinc-400 font-mono mt-0.5">{selected.email} • {selected.phone}</p>
                </div>
                <button
                  onClick={() => toggleRead(selected.id)}
                  className="text-xs border border-zinc-700 px-3 py-1.5 text-zinc-300 hover:bg-zinc-800"
                >
                  {selected.read ? 'Mark Unread' : 'Mark Read'}
                </button>
              </div>

              <div>
                <span className="text-[10px] uppercase font-mono text-zinc-500 tracking-widest block mb-2">Project Category</span>
                <span className="text-xs bg-zinc-900 border border-zinc-800 px-3 py-1 text-white capitalize font-mono">
                  {selected.category} Architecture
                </span>
              </div>

              <div>
                <span className="text-[10px] uppercase font-mono text-zinc-500 tracking-widest block mb-2">Message Body</span>
                <p className="text-xs text-zinc-300 font-sans leading-relaxed bg-zinc-900/60 p-4 border border-zinc-800">
                  {selected.message}
                </p>
              </div>

              <div className="pt-6 border-t border-zinc-800 flex gap-4">
                <a
                  href={`mailto:${selected.email}`}
                  className="bg-white text-black font-bold px-5 py-2 text-xs hover:bg-zinc-200"
                >
                  Reply via Email →
                </a>
              </div>
            </div>
          ) : (
            <div className="py-24 text-center text-zinc-500">
              Select an inquiry from the inbox to view details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
