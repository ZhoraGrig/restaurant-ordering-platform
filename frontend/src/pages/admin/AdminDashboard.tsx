import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getAnalyticsStats } from '../../api/analytics';
import Spinner from '../../components/Spinner';

const statusLabels: Record<string, string> = {
  pending: 'Pending',
  preparing: 'Preparing',
  on_the_way: 'On the way',
  delivered: 'Delivered',
};

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  preparing: 'bg-blue-100 text-blue-800',
  on_the_way: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
};

const links = [
  {
    to: '/admin/categories',
    label: 'Categories',
    desc: 'Manage food categories',
    icon: (
      <svg className="h-8 w-8 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
      </svg>
    ),
  },
  {
    to: '/admin/products',
    label: 'Products',
    desc: 'Manage menu items',
    icon: (
      <svg className="h-8 w-8 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
  },
  {
    to: '/admin/orders',
    label: 'Orders',
    desc: 'View and update orders',
    icon: (
      <svg className="h-8 w-8 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15a2.25 2.25 0 012.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
      </svg>
    ),
  },
];

function formatCurrency(value: number) {
  return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatShortDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export default function AdminDashboard() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['analytics'],
    queryFn: getAnalyticsStats,
  });

  return (
    <div className="py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="mt-1 text-gray-500">Manage your restaurant from here</p>
      </div>

      {/* Navigation Cards */}
      <div className="mb-10">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Quick Links</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {links.map((l) => (
              <Link
                  key={l.to}
                  to={l.to}
                  className="group flex items-center gap-4 rounded-lg border-l-4 border-l-orange-400 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex-shrink-0 rounded-lg bg-orange-50 p-3 transition-colors duration-200 group-hover:bg-orange-100">
                  {l.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-orange-600">{l.label}</h3>
                  <p className="mt-0.5 text-sm text-gray-500">{l.desc}</p>
                </div>
              </Link>
          ))}
        </div>
      </div>

      {isLoading || !stats ? (
        <Spinner />
      ) : (
        <div className="mb-10 space-y-6">
          {/* KPI Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <KpiCard label="Total Revenue" value={formatCurrency(stats.totalRevenue)} />
            <KpiCard label="Total Orders" value={String(stats.totalOrders)} />
            <KpiCard label="Total Users" value={String(stats.totalUsers)} />
            <KpiCard label="Total Products" value={String(stats.totalProducts)} />
          </div>

          {/* Orders by Status + Revenue by Day */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Orders by Status */}
            <div className="rounded-lg border bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-gray-900">Orders by Status</h2>
              <div className="space-y-3">
                {Object.entries(statusLabels).map(([key, label]) => {
                  const count = stats.ordersByStatus[key] ?? 0;
                  const maxCount = Math.max(...Object.values(stats.ordersByStatus), 1);
                  const pct = (count / maxCount) * 100;
                  return (
                    <div key={key}>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span className="text-gray-700">{label}</span>
                        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[key]}`}>
                          {count}
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
                        <div
                          className="h-full rounded-full bg-orange-400 transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Revenue Last 7 Days */}
            <div className="rounded-lg border bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-gray-900">Revenue (Last 7 Days)</h2>
              {stats.revenueByDay.length === 0 ? (
                <p className="text-sm text-gray-400">No revenue data yet</p>
              ) : (
                <div className="flex items-end gap-2" style={{ height: 160 }}>
                  {stats.revenueByDay.map((d) => {
                    const maxRev = Math.max(...stats.revenueByDay.map((r) => r.revenue), 1);
                    const pct = (d.revenue / maxRev) * 100;
                    return (
                      <div key={d.date} className="flex flex-1 flex-col items-center gap-1">
                        <span className="text-xs font-medium text-gray-600">
                          {formatCurrency(d.revenue)}
                        </span>
                        <div className="w-full flex items-end" style={{ height: 120 }}>
                          <div
                            className="w-full rounded-t bg-orange-400 transition-all"
                            style={{ height: `${Math.max(pct, 2)}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-500">{formatShortDate(d.date)}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Top Products + Recent Orders */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Top 5 Products */}
            <div className="rounded-lg border bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-gray-900">Top Products</h2>
              {stats.topProducts.length === 0 ? (
                <p className="text-sm text-gray-400">No product data yet</p>
              ) : (
                <ol className="space-y-3">
                  {stats.topProducts.map((p, i) => (
                    <li key={p.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-100 text-sm font-semibold text-orange-600">
                          {i + 1}
                        </span>
                        <span className="text-sm font-medium text-gray-800">{p.name}</span>
                      </div>
                      <span className="text-sm text-gray-500">{p.totalQty} sold</span>
                    </li>
                  ))}
                </ol>
              )}
            </div>

            {/* Recent 5 Orders */}
            <div className="rounded-lg border bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-gray-900">Recent Orders</h2>
              {stats.recentOrders.length === 0 ? (
                <p className="text-sm text-gray-400">No orders yet</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b text-xs uppercase text-gray-500">
                        <th className="pb-2 font-medium">ID</th>
                        <th className="pb-2 font-medium">Total</th>
                        <th className="pb-2 font-medium">Status</th>
                        <th className="pb-2 font-medium">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {stats.recentOrders.map((o) => (
                        <tr key={o.id}>
                          <td className="py-2 font-mono text-gray-700">#{o.id}</td>
                          <td className="py-2 text-gray-700">{formatCurrency(o.total)}</td>
                          <td className="py-2">
                            <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[o.status] ?? 'bg-gray-100 text-gray-700'}`}>
                              {statusLabels[o.status] ?? o.status}
                            </span>
                          </td>
                          <td className="py-2 text-gray-500">{formatDate(o.createdAt)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function KpiCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border bg-white p-6 shadow-sm">
      <p className="text-sm font-medium text-gray-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}
