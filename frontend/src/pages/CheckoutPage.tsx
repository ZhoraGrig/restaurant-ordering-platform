import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { createOrder } from '../api/orders';
import AddressPickerMap from '../components/AddressPickerMap';
import DeliveryFields from '../components/DeliveryFields';
import toast from 'react-hot-toast';

const LAST_ADDRESS_KEY = 'lastDeliveryAddress';

function getSavedAddress() {
  try {
    const saved = localStorage.getItem(LAST_ADDRESS_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export default function CheckoutPage() {
  const { user } = useAuth();
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const saved = getSavedAddress();
  const [address, setAddress] = useState(saved?.address ?? user?.address ?? '');
  const [apartment, setApartment] = useState(saved?.apartment ?? user?.apartment ?? '');
  const [floor, setFloor] = useState(saved?.floor ?? user?.floor ?? '');
  const [intercom, setIntercom] = useState(saved?.intercom ?? user?.intercom ?? '');
  const [entrance, setEntrance] = useState(saved?.entrance ?? user?.entrance ?? '');
  const [phone, setPhone] = useState(saved?.phone ?? user?.phone ?? '');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'terminal'>('cash');

  const mutation = useMutation({
    mutationFn: createOrder,
    onSuccess: () => {
      localStorage.setItem(LAST_ADDRESS_KEY, JSON.stringify({
        address, apartment, floor, intercom, entrance, phone,
      }));
      clearCart();
      toast.success('Order placed successfully!');
      navigate('/profile');
    },
    onError: () => toast.error('Failed to place order'),
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!items.length) return;
    mutation.mutate({
      items: items.map((i) => ({
        productId: i.productId,
        name: i.name,
        price: i.price,
        quantity: i.quantity,
      })),
      total: totalPrice,
      address,
      apartment,
      floor,
      intercom,
      entrance,
      phone,
      paymentMethod,
    });
  };

  if (!items.length) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="mx-auto max-w-lg py-8">
      <h1 className="mb-6 text-2xl font-bold">Checkout</h1>
      <form onSubmit={handleSubmit} className="space-y-6 rounded-lg border bg-white p-6 shadow-sm">
        <div>
          <h3 className="mb-2 font-semibold">Order Summary</h3>
          {items.map((item) => (
            <div key={item.productId} className="flex justify-between text-sm text-gray-600">
              <span>{item.name} x {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="mt-2 border-t pt-2 text-right font-semibold">
            Total: ${totalPrice.toFixed(2)}
          </div>
        </div>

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

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Payment Method
          </label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="payment"
                value="cash"
                checked={paymentMethod === 'cash'}
                onChange={() => setPaymentMethod('cash')}
                className="accent-orange-500"
              />
              Cash on Delivery
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="payment"
                value="terminal"
                checked={paymentMethod === 'terminal'}
                onChange={() => setPaymentMethod('terminal')}
                className="accent-orange-500"
              />
              Card (Courier Terminal)
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={mutation.isPending}
          className="w-full rounded bg-orange-500 py-2 font-medium text-white hover:bg-orange-600 disabled:opacity-50"
        >
          {mutation.isPending ? 'Placing Order...' : 'Place Order'}
        </button>
      </form>
    </div>
  );
}
