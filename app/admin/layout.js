export const metadata = { title: "Admin | Wayang Uwuh", robots: { index: false, follow: false } };
export default function AdminLayout({ children }) {
  return <div className="admin">{children}</div>;
}
