import { useState, useMemo, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { io } from 'socket.io-client';
import { getAllOrders, updateOrderStatus } from '../../api/orders';
import Badge from '../../components/Badge';
import Spinner from '../../components/Spinner';
import toast from 'react-hot-toast';

const statuses = ['pending', 'preparing', 'on_the_way', 'delivered'];

function playNotificationSound() {
  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.frequency.value = 880;
  osc.type = 'sine';
  gain.gain.setValueAtTime(0.3, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
  osc.start();
  osc.stop(ctx.currentTime + 0.5);
}

export default function AdminOrders() {
  const queryClient = useQueryClient();
  const [filterStatus, setFilterStatus] = useState('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const { data: orders, isLoading } = useQuery({
    queryKey: ['adminOrders'],
    queryFn: getAllOrders,
    refetchInterval: 15000,
  });

  const onNewOrder = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ['adminOrders'] });
    playNotificationSound();
    toast('New order received!', { icon: '🔔' });
  }, [queryClient]);

  useEffect(() => {
    const socket = io({ transports: ['websocket'] });
    socket.on('newOrder', onNewOrder);
    return () => { socket.disconnect(); };
  }, [onNewOrder]);

  const filteredOrders = useMemo(() => {
    if (!orders) return [];
    let result = filterStatus ? orders.filter((o) => o.status === filterStatus) : [...orders];
    result.sort((a, b) => {
      const diff = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      return sortOrder === 'newest' ? -diff : diff;
    });
    return result;
  }, [orders, filterStatus, sortOrder]);

  const mutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      updateOrderStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminOrders'] });
      toast.success('Status updated');
    },
  });

  if (isLoading) return <Spinner />;

  return (
    <div className="py-8">
      <div className="mb-6">
        <Link to="/admin" className="inline-flex items-center gap-1 text-sm text-gray-500 transition-colors hover:text-orange-600">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Back to Dashboard
        </Link>
      </div>

      <h1 className="mb-4 text-2xl font-bold">Orders</h1>

      <div className="mb-4 flex items-center gap-3">
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
        >
          <option value="">All statuses</option>
          {statuses.map((s) => (
            <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>
          ))}
        </select>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as 'newest' | 'oldest')}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>

      {!filteredOrders.length ? (
        <div className="rounded-lg border bg-white py-12 text-center shadow-sm">
          <svg className="mx-auto h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15a2.25 2.25 0 012.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
          </svg>
          <p className="mt-3 text-gray-500">{filterStatus ? 'No orders match this filter' : 'No orders yet'}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <div key={order._id} className="overflow-hidden rounded-lg border bg-white shadow-sm">
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-gray-50 px-5 py-3">
                <div className="flex items-center gap-3 text-sm">
                  <span className="rounded bg-gray-200 px-2 py-0.5 font-mono text-xs text-gray-700">
                    #{order._id.slice(-6)}
                  </span>
                  <span className="text-gray-500">
                    {new Date(order.createdAt).toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Badge status={order.status} />
                  <select
                    value={order.status}
                    onChange={(e) =>
                      mutation.mutate({ id: order._id, status: e.target.value })
                    }
                    className="rounded-lg border bg-white px-2 py-1 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                  >
                    {statuses.map((s) => (
                      <option key={s} value={s}>
                        {s.replace(/_/g, ' ')}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Items */}
              <div className="px-5 py-3">
                <table className="w-full text-sm">
                  <tbody>
                    {order.items.map((item, i) => (
                      <tr key={i} className="border-b last:border-0">
                        <td className="py-1.5 text-gray-700">{item.name}</td>
                        <td className="py-1.5 text-center text-gray-500">x{item.quantity}</td>
                        <td className="py-1.5 text-right text-gray-700">${(item.price * item.quantity).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Footer */}
              <div className="border-t bg-gray-50 px-5 py-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                    <span>{order.address}</span>
                    <span className="text-gray-300">|</span>
                    <span>{order.paymentMethod === 'cash' ? 'Cash' : 'Card'}</span>
                  </div>
                  <span className="text-lg font-bold text-gray-900">${order.total.toFixed(2)}</span>
                </div>

                {(order.apartment || order.floor || order.intercom || order.entrance || order.phone) && (
                  <div className="mt-2 rounded-md bg-orange-50 px-3 py-2 text-xs text-gray-600">
                    <div className="flex flex-wrap gap-x-4 gap-y-1">
                      {order.phone && (
                        <span className="inline-flex items-center gap-1">
                          <svg className="h-3 w-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                          </svg>
                          {order.phone}
                        </span>
                      )}
                      {order.apartment && <span>Apt: {order.apartment}</span>}
                      {order.entrance && <span>Entrance: {order.entrance}</span>}
                      {order.floor && <span>Floor: {order.floor}</span>}
                      {order.intercom && <span>Intercom: {order.intercom}</span>}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
