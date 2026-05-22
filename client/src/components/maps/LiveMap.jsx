import {MapContainer,TileLayer,Marker,Popup,} from "react-leaflet";
import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({

  iconRetinaUrl: markerIcon2x,

  iconUrl: markerIcon,

  shadowUrl: markerShadow,

});
function LiveMap({ location }) {

  if (!location) {

    return <p>Loading map...</p>;
  }

  return (

    <MapContainer

      center={[
        location.latitude,
        location.longitude,
      ]}

      zoom={17}

      scrollWheelZoom={true}

      className="live-map"
    >

      <TileLayer

        attribution='&copy; OpenStreetMap contributors'

        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Marker

        position={[
          location.latitude,
          location.longitude,
        ]}
      >

        <Popup>
          You are here 🚨
        </Popup>

      </Marker>

    </MapContainer>

  );
}

export default LiveMap;