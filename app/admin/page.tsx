import Link from 'next/link';
import { getAllProjects } from '@/lib/api';
import ProjectMap from '@/components/projects/ProjectMap';

export default function AdminDashboardPage() {
  const allProjects = getAllProjects();

  const totalProjects = allProjects.length + 1; // Including under construction
  const publishedCount = allProjects.filter(p => p.status === 'published').length;
  const underConstructionCount = 1;
  const draftCount = 2;

  const recentProjects = allProjects.slice(0, 5);

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-6">
        <div>
          <h1 className="text-xl font-bold text-white tracking-wider">STUDIO OVERVIEW</h1>
          <p className="text-zinc-500 text-xs mt-1">Portfolio Metrics & Active Projects</p>
        </div>
        <Link
          href="/admin/projects/new"
          className="bg-white text-black font-semibold px-4 py-2 text-xs hover:bg-zinc-200 transition-colors"
        >
          + Create New Project
        </Link>
      </div>

      {/* Totals Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#141414] border border-zinc-800 p-6 rounded-sm">
          <span className="text-zinc-500 text-[10px] uppercase tracking-widest block mb-2">Total Projects</span>
          <span className="text-3xl font-bold text-white">{totalProjects}</span>
          <span className="text-[10px] text-zinc-500 block mt-2">Across 4 categories</span>
        </div>

        <div className="bg-[#141414] border border-zinc-800 p-6 rounded-sm">
          <span className="text-zinc-500 text-[10px] uppercase tracking-widest block mb-2">Published</span>
          <span className="text-3xl font-bold text-emerald-400">{publishedCount}</span>
          <span className="text-[10px] text-zinc-500 block mt-2">Live on public site</span>
        </div>

        <div className="bg-[#141414] border border-zinc-800 p-6 rounded-sm">
          <span className="text-zinc-500 text-[10px] uppercase tracking-widest block mb-2">Under Construction</span>
          <span className="text-3xl font-bold text-amber-400">{underConstructionCount}</span>
          <span className="text-[10px] text-zinc-500 block mt-2">Milestones tracked</span>
        </div>

        <div className="bg-[#141414] border border-zinc-800 p-6 rounded-sm">
          <span className="text-zinc-500 text-[10px] uppercase tracking-widest block mb-2">Drafts</span>
          <span className="text-3xl font-bold text-zinc-400">{draftCount}</span>
          <span className="text-[10px] text-zinc-500 block mt-2">Unpublished entries</span>
        </div>
      </div>

      {/* Recent Projects Table & Mini Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Table */}
        <div className="lg:col-span-8 bg-[#141414] border border-zinc-800 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider">Recent Projects</h2>
            <Link href="/admin/projects" className="text-zinc-400 hover:text-white text-xs underline">View All →</Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-800 text-[10px] uppercase text-zinc-500">
                  <th className="pb-3">Title</th>
                  <th className="pb-3">Category</th>
                  <th className="pb-3">Location</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60 text-xs">
                {recentProjects.map((p) => (
                  <tr key={p.id} className="hover:bg-zinc-900/50">
                    <td className="py-3 font-medium text-white">{p.title}</td>
                    <td className="py-3 text-zinc-400 capitalize">{p.category}</td>
                    <td className="py-3 text-zinc-400">{p.location.city}, {p.location.country}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 text-[9px] uppercase font-bold tracking-wider ${
                        p.status === 'published' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-amber-950 text-amber-400 border border-amber-800'
                      }`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <Link href={`/admin/projects/${p.id}/edit`} className="text-zinc-300 hover:text-white underline text-[11px]">
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mini Map */}
        <div className="lg:col-span-4 bg-[#141414] border border-zinc-800 p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-bold text-white uppercase tracking-wider mb-2">Global Portfolio Map</h2>
            <p className="text-zinc-500 text-[11px] mb-4">Coordinates centered on Kyoto Pavilion</p>
          </div>
          <ProjectMap
            coordinates={{ lat: 35.0116, lng: 135.7681 }}
            city="Kyoto"
            title="Studio Map"
          />
        </div>
      </div>
    </div>
  );
}
