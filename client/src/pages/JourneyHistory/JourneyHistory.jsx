import {useEffect,useState,} from "react";

import {
  getJourneys,
} from "../../api/journeyApi";

import JourneyMap
from "../../components/maps/JourneyMap";

function JourneyHistory() {

  const [journeys, setJourneys] =
    useState([]);

  const [selectedJourney, setSelectedJourney] =
    useState(null);

  /* LOAD JOURNEYS */

  useEffect(() => {

    async function fetchJourneys() {

      try {

        const data =
          await getJourneys();

        setJourneys(data);

      } catch (error) {

        console.log(error);

      }

    }

    fetchJourneys();

  }, []);

  return (

    <div className="journey-history-page">

      <div className="journey-history-card">

        <h1>
          Journey History
        </h1>

        <div className="journey-list">

          {journeys.map((journey) => (

            <div
              key={journey._id}
              className="journey-item"
            >

              <h3>
                Journey Session
              </h3>

              <p>
                Status:
                {" "}
                {journey.status}
              </p>

              <p>
                Route Points:
                {" "}
                {journey.locations.length}
              </p>

              <button
                className="view-btn"
                onClick={() =>
                  setSelectedJourney(journey)
                }
              >
                View Route
              </button>

            </div>

          ))}

        </div>

        {/* ROUTE MAP */}

        {selectedJourney && (

          <div className="journey-map-section">

            <h2>
              Route Visualization
            </h2>

            <JourneyMap
              locations={
                selectedJourney.locations
              }
            />

          </div>

        )}

      </div>

    </div>
  );
}

export default JourneyHistory;