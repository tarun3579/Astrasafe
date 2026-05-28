import {

  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,

} from "react-leaflet";

import heatmapData
from "../../data/heatmapData";

function EmergencyHeatmap() {

  return (

    <div className="heatmap-container">

      <h2>
        AI Emergency Heatmap
      </h2>

      <MapContainer

        center={[28.6139, 77.2090]}

        zoom={10}

        className="heatmap-map"
      >

        <TileLayer

          attribution='&copy; OpenStreetMap contributors'

          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* HEAT POINTS */}

        {heatmapData.map((point) => (

          <CircleMarker

            key={point.id}

            center={[
              point.latitude,
              point.longitude,
            ]}

            radius={
              point.intensity === "high"
                ? 25
                : point.intensity === "medium"
                ? 18
                : 12
            }

            pathOptions={{

              color:
                point.intensity === "high"
                  ? "red"
                  : point.intensity ===
                    "medium"
                  ? "orange"
                  : "yellow",

              fillOpacity: 0.5,

            }}
          >

            <Popup>

              Emergency Density:
              {" "}

              {point.intensity}

            </Popup>

          </CircleMarker>

        ))}

      </MapContainer>

    </div>

  );
}

export default EmergencyHeatmap;