import routesData
from "../../data/routesData";

function SafeRoutePanel() {

  /* BEST ROUTE */

  const safestRoute =

    routesData.reduce(

      (best, current) =>

        current.safetyScore >
        best.safetyScore

          ? current

          : best

    );

  return (

    <div className="safe-route-panel">

      <h2>
        AI Safe Route Analysis
      </h2>

      {/* RECOMMENDED */}

      <div className="recommended-route">

        <h3>
          Recommended Route ✅
        </h3>

        <p>

          {safestRoute.name}

        </p>

        <p>

          Safety Score:
          {" "}

          {safestRoute.safetyScore}

        </p>

        <p>

          ETA:
          {" "}

          {safestRoute.estimatedTime}

        </p>

      </div>

      {/* ALL ROUTES */}

      <div className="route-grid">

        {routesData.map((route) => (

          <div
            key={route.id}
            className="route-card"
          >

            <h3>
              {route.name}
            </h3>

            <p>

              Risk:
              {" "}

              {route.riskLevel}

            </p>

            <p>

              ETA:
              {" "}

              {route.estimatedTime}

            </p>

            <p>

              Safety:
              {" "}

              {route.safetyScore}
              /100

            </p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default SafeRoutePanel;