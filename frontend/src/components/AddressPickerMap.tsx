import { useEffect, useRef, useState } from 'react';

interface AddressPickerMapProps {
  address: string;
  onAddressChange: (address: string) => void;
}

const YEREVAN_CENTER: [number, number] = [40.1872, 44.5152];

export default function AddressPickerMap({ address, onAddressChange }: AddressPickerMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const markerRef = useRef<any>(null);
  const ymapsReadyRef = useRef(false);
  const forwardGeocodeRef = useRef<(addr: string) => void>();
  const onChangeRef = useRef(onAddressChange);
  onChangeRef.current = onAddressChange;
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();

  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    if (typeof ymaps === 'undefined') return;

    let destroyed = false;

    const placeMarker = (coords: [number, number]) => {
      if (!mapRef.current) return;
      if (markerRef.current) {
        markerRef.current.geometry.setCoordinates(coords);
      } else {
        const marker = new ymaps.Placemark(coords, {}, {
          preset: 'islands#redDotIcon',
          draggable: true,
        });
        marker.events.add('dragend', () => {
          const c = marker.geometry.getCoordinates() as [number, number];
          reverseGeocode(c);
        });
        mapRef.current.geoObjects.add(marker);
        markerRef.current = marker;
      }
    };

    const reverseGeocode = (coords: [number, number]) => {
      ymaps.geocode(coords).then((res: any) => {
        if (destroyed) return;
        const first = res.geoObjects.get(0);
        if (first) {
          onChangeRef.current(first.getAddressLine());
        }
      });
    };

    const forwardGeocode = (addr: string) => {
      ymaps.geocode(addr).then((res: any) => {
        if (destroyed) return;
        const first = res.geoObjects.get(0);
        if (first) {
          const coords = first.geometry.getCoordinates() as [number, number];
          placeMarker(coords);
          mapRef.current?.setCenter(coords, 15);
        }
      });
    };

    forwardGeocodeRef.current = forwardGeocode;

    ymaps.ready(() => {
      if (destroyed || !containerRef.current) return;
      ymapsReadyRef.current = true;

      const initMap = (center: [number, number]) => {
        if (destroyed || !containerRef.current) return;

        const map = new ymaps.Map(containerRef.current, {
          center,
          zoom: 15,
          controls: ['zoomControl'],
        });
        mapRef.current = map;

        map.events.add('click', (e: any) => {
          const coords = e.get('coords') as [number, number];
          placeMarker(coords);
          reverseGeocode(coords);
        });
      };

      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => initMap([pos.coords.latitude, pos.coords.longitude]),
          () => initMap(YEREVAN_CENTER),
        );
      } else {
        initMap(YEREVAN_CENTER);
      }
    });

    return () => {
      destroyed = true;
      ymapsReadyRef.current = false;
      if (mapRef.current) {
        mapRef.current.destroy();
        mapRef.current = null;
        markerRef.current = null;
      }
    };
  }, []);

  const handleInputChange = (value: string) => {
    onAddressChange(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (value.length < 3) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    debounceRef.current = setTimeout(() => {
      if (!ymapsReadyRef.current) return;
      ymaps.geocode(value, { results: 5 }).then((res: any) => {
        const items: string[] = [];
        res.geoObjects.each((obj: any) => {
          items.push(obj.getAddressLine());
        });
        setSuggestions(items);
        setShowSuggestions(items.length > 0);
      });
    }, 300);
  };

  const handleSuggestionClick = (suggestion: string) => {
    onAddressChange(suggestion);
    setSuggestions([]);
    setShowSuggestions(false);
    forwardGeocodeRef.current?.(suggestion);
  };

  return (
    <div>
      <div className="relative">
        <input
          type="text"
          value={address}
          onChange={(e) => handleInputChange(e.target.value)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
          placeholder="Enter address or click on the map"
          className="mb-2 w-full rounded border border-gray-300 px-3 py-2 focus:border-orange-500 focus:outline-none"
        />
        {showSuggestions && (
          <ul className="absolute left-0 right-0 top-full z-50 max-h-48 overflow-y-auto rounded border border-gray-200 bg-white shadow-lg">
            {suggestions.map((s, i) => (
              <li
                key={i}
                onMouseDown={() => handleSuggestionClick(s)}
                className="cursor-pointer px-3 py-2 text-sm text-gray-700 hover:bg-orange-50"
              >
                {s}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div
        ref={containerRef}
        className="h-64 w-full rounded border border-gray-300"
      />
    </div>
  );
}
