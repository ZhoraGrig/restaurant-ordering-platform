interface DeliveryFieldsProps {
  apartment: string;
  floor: string;
  intercom: string;
  entrance: string;
  phone: string;
  onChange: (fields: { apartment: string; floor: string; intercom: string; entrance: string; phone: string }) => void;
}

export default function DeliveryFields({ apartment, floor, intercom, entrance, phone, onChange }: DeliveryFieldsProps) {
  const update = (field: string, value: string) =>
    onChange({ apartment, floor, intercom, entrance, phone, [field]: value });

  return (
    <div className="space-y-3">
      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">Phone</label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => update('phone', e.target.value)}
          placeholder="Phone number"
          className="w-full rounded border border-gray-300 px-3 py-2 focus:border-orange-500 focus:outline-none"
        />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Apartment</label>
          <input
            type="text"
            value={apartment}
            onChange={(e) => update('apartment', e.target.value)}
            placeholder="Apt"
            className="w-full rounded border border-gray-300 px-3 py-2 focus:border-orange-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Entrance</label>
          <input
            type="text"
            value={entrance}
            onChange={(e) => update('entrance', e.target.value)}
            placeholder="Entrance"
            className="w-full rounded border border-gray-300 px-3 py-2 focus:border-orange-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Floor</label>
          <input
            type="text"
            value={floor}
            onChange={(e) => update('floor', e.target.value)}
            placeholder="Floor"
            className="w-full rounded border border-gray-300 px-3 py-2 focus:border-orange-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Intercom</label>
          <input
            type="text"
            value={intercom}
            onChange={(e) => update('intercom', e.target.value)}
            placeholder="Code"
            className="w-full rounded border border-gray-300 px-3 py-2 focus:border-orange-500 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
