import {

  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Circle,

} from "react-leaflet";

import L from "leaflet";

import markerIcon2x
from "leaflet/dist/images/marker-icon-2x.png";

import markerIcon
from "leaflet/dist/images/marker-icon.png";

import markerShadow
from "leaflet/dist/images/marker-shadow.png";

import dangerZones
from "../../data/dangerZones";

/* FIX MARKER ISSUE */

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

      {/* MAP TILES */}

      <TileLayer

        attribution='&copy; OpenStreetMap contributors'

        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* USER LOCATION */}

      <Marker

        position={[
          location.latitude,
          location.longitude,
        ]}
      >

        <Popup>

          You are here 📍

          <br />

          Live tracking active

        </Popup>

      </Marker>

      {/* DANGER ZONES */}

      {dangerZones.map((zone) => (

        <Circle

          key={zone.id}

          center={[
            zone.latitude,
            zone.longitude,
          ]}

          radius={500}

          pathOptions={{

            color:
              zone.riskLevel === "high"
                ? "red"
                : "orange",

            fillColor:
              zone.riskLevel === "high"
                ? "red"
                : "orange",

            fillOpacity: 0.4,

          }}

        >

          <Popup>

            <strong>
              {zone.name}
            </strong>

            <br />

            Risk Level:
            {" "}
            {zone.riskLevel}

          </Popup>

        </Circle>

      ))}

    </MapContainer>

  );
}

export default LiveMap;