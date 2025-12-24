import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import dassamFallsImage from "@assets/Dassam falls_1757522296916.jpg";
import hundruFallsImage from "@assets/Hundru falls_1757522296918.jpg";
import jonhaFallsImage from "@assets/Jonha falls_1757522296919.jpg";
import lodhWaterfallsImage from "@assets/Lodh waterfalls_1757522296921.jpg";
import parashnathImage from "@assets/Parashnath_1757522296922.jpg";
import netarhatImage from "@assets/Netarhat_1757522307929.jpg";

// Fix for default markers
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const places = [
  {
    name: "Hundru Falls",
    coords: [23.3830, 85.3533] as [number, number],
    img: hundruFallsImage,
    desc: "One of the highest waterfalls in Jharkhand, located on Subarnarekha river."
  },
  {
    name: "Dassam Falls",
    coords: [22.5647, 85.5200] as [number, number],
    img: dassamFallsImage,
    desc: "A spectacular waterfall near Ranchi, popular among tourists."
  },
  {
    name: "Jonha Falls",
    coords: [23.4500, 85.5667] as [number, number],
    img: jonhaFallsImage,
    desc: "Also called Gautamdhara Falls, a scenic waterfall with stairs to reach."
  },
  {
    name: "Lodh Waterfall",
    coords: [23.3023, 84.5398] as [number, number],
    img: lodhWaterfallsImage,
    desc: "Tallest waterfall in Jharkhand, inside Palamau Tiger Reserve."
  },
  {
    name: "Netarhat",
    coords: [23.4737, 84.2702] as [number, number],
    img: netarhatImage,
    desc: "Known as Queen of Chotanagpur, famous for sunrise & sunset views."
  },
  {
    name: "Parasnath Hills",
    coords: [23.9814, 86.1467] as [number, number],
    img: parashnathImage,
    desc: "A holy Jain pilgrimage site, highest hill in Jharkhand."
  }
];

// Custom tourism icon
const tourismIcon = L.icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/854/854878.png',
  iconSize: [30, 30],
  iconAnchor: [15, 30],
  popupAnchor: [0, -30]
});

export function TourismMap() {
  return (
    <div className="h-96 w-full rounded-xl overflow-hidden" data-testid="tourism-map">
      <MapContainer
        center={[23.6102, 85.2799] as [number, number]}
        zoom={9}
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <TileLayer
          attribution='© OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {places.map((place, index) => (
          <Marker
            key={index}
            position={place.coords}
            icon={tourismIcon}
          >
            <Popup>
              <div className="text-center">
                <img
                  src={place.img}
                  alt={place.name}
                  className="w-36 h-24 object-cover rounded-lg mb-2"
                />
                <div className="font-bold text-sm text-gray-800 mb-1">
                  {place.name}
                </div>
                <div className="text-xs text-gray-600">
                  {place.desc}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}