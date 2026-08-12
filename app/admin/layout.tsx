import AdminSidebar from '@/components/admin/Sidebar';

export const metadata = {
  title: 'ARCORA Admin Dashboard',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-[#0A0A0A] text-zinc-100 min-h-screen flex font-mono text-xs">
      <AdminSidebar />
      <main className="flex-1 overflow-y-auto p-8 md:p-12">
        {children}
      </main>
    </div>
  );
}
