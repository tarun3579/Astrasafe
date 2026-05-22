import {

  MapContainer,
  TileLayer,
  Polyline,
  Marker,

} from "react-leaflet";

function JourneyMap({ locations }) {

  if (!locations.length) {

    return <p>No route data</p>;
  }

  /* CONVERT COORDINATES */

  const positions =
    locations.map((loc) => [

      loc.latitude,
      loc.longitude,

    ]);

  return (

    <MapContainer

      center={positions[0]}

      zoom={14}

      className="journey-map"
    >

      <TileLayer

        attribution='&copy; OpenStreetMap contributors'

        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* ROUTE */}

      <Polyline
        positions={positions}
      />

      {/* START */}

      <Marker position={positions[0]} />

      {/* END */}

      <Marker
        position={
          positions[
            positions.length - 1
          ]
        }
      />

    </MapContainer>
  );
}

export default JourneyMap;