import AdminSidebar from '@/components/admin/Sidebar';
import './admin.css';

export const metadata = {
  title: 'ARCORA Admin Dashboard',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="ad-shell">
      <AdminSidebar />
      <main className="ad-main">
        {children}
      </main>
    </div>
  );
}
