import { useState, FormEvent } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../contexts/AuthContext';
import { getMyOrders } from '../api/orders';
import { updateAddress } from '../api/users';
import AddressPickerMap from '../components/AddressPickerMap';
import DeliveryFields from '../components/DeliveryFields';
import Badge from '../components/Badge';
import Spinner from '../components/Spinner';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [address, setAddress] = useState(user?.address || '');
  const [apartment, setApartment] = useState(user?.apartment || '');
  const [floor, setFloor] = useState(user?.floor || '');
  const [intercom, setIntercom] = useState(user?.intercom || '');
  const [entrance, setEntrance] = useState(user?.entrance || '');
  const [phone, setPhone] = useState(user?.phone || '');

  const { data: orders, isLoading } = useQuery({
    queryKey: ['myOrders'],
    queryFn: getMyOrders,
    refetchInterval: 30000,
  });

  const addressMutation = useMutation({
    mutationFn: () => updateAddress({ address, apartment, floor, intercom, entrance, phone }),
    onSuccess: () => toast.success('Address updated'),
    onError: () => toast.error('Failed to update address'),
  });

  const handleAddress = (e: FormEvent) => {
    e.preventDefault();
    addressMutation.mutate();
  };

  return (
    <div className="mx-auto max-w-2xl py-8">
      <h1 className="mb-6 text-2xl font-bold">Profile</h1>

      <div className="mb-8 rounded-lg border bg-white p-6 shadow-sm">
        <p className="mb-4 text-gray-600">
          <span className="font-medium">Email:</span> {user?.email}
        </p>
        <form onSubmit={handleAddress} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Delivery Address
            </label>
            <AddressPickerMap address={address} onAddressChange={setAddress} />
          </div>
          <DeliveryFields
            apartment={apartment}
            floor={floor}
            intercom={intercom}
            entrance={entrance}
            phone={phone}
            onChange={(f) => {
              setApartment(f.apartment);
              setFloor(f.floor);
              setIntercom(f.intercom);
              setEntrance(f.entrance);
              setPhone(f.phone);
            }}
          />
          <button
            type="submit"
            disabled={addressMutation.isPending}
            className="rounded bg-orange-500 px-4 py-2 text-sm font-medium text-white hover:bg-orange-600 disabled:opacity-50"
          >
            Update Address
          </button>
        </form>
      </div>

      <h2 className="mb-4 text-xl font-semibold">My Orders</h2>
      {isLoading ? (
        <Spinner />
      ) : !orders?.length ? (
        <p className="text-gray-500">No orders yet</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="rounded-lg border bg-white p-4 shadow-sm">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  {new Date(order.createdAt).toLocaleString()}
                </span>
                <Badge status={order.status} />
              </div>
              <div className="space-y-1 text-sm text-gray-600">
                {order.items.map((item, i) => (
                  <div key={i} className="flex justify-between">
                    <span>{item.name} x {item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-2 flex justify-between border-t pt-2 text-sm">
                <span className="text-gray-500">
                  {order.paymentMethod === 'cash' ? 'Cash' : 'Card'} | {order.address}
                </span>
                <span className="font-semibold">${order.total.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
