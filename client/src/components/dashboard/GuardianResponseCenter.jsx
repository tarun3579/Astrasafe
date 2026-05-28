import {

  useEffect,
  useState,

} from "react";

import {

  createGuardianResponse,
  getGuardianResponses,
  acknowledgeGuardian,

} from "../../api/guardianResponseApi";

function GuardianResponseCenter() {

  const [responses, setResponses] =
    useState([]);

  /* LOAD */

  async function loadResponses() {

    try {

      const data =

        await getGuardianResponses();

      setResponses(data);

    } catch (error) {

      console.log(error);

    }

  }

  useEffect(() => {

    loadResponses();

  }, []);

  /* CREATE DEMO */

  async function addGuardian() {

    try {

      await createGuardianResponse(
        "Emergency Guardian"
      );

      loadResponses();

    } catch (error) {

      console.log(error);

    }

  }

  /* ACKNOWLEDGE */

  async function handleAcknowledge(id) {

    try {

      await acknowledgeGuardian(id);

      loadResponses();

    } catch (error) {

      console.log(error);

    }

  }

  return (

    <div className="guardian-response-container">

      <h2>
        Guardian Response Center
      </h2>

      {/* CREATE */}

      <button
        className="auth-btn"
        onClick={addGuardian}
      >

        Add Emergency Alert

      </button>

      {/* LIST */}

      <div className="guardian-response-list">

        {responses.map((response) => (

          <div
            key={response._id}
            className="guardian-response-card"
          >

            <h3>
              {response.guardianName}
            </h3>

            <p>

              Status:
              {" "}

              {response.status}

            </p>

            <p>

              Response Time:
              {" "}

              {response.responseTime}
              {" "}
              mins

            </p>

            {response.status ===
              "pending" && (

              <button

                className="start-btn"

                onClick={() =>

                  handleAcknowledge(
                    response._id
                  )

                }

              >

                Acknowledge

              </button>

            )}

          </div>

        ))}

      </div>

    </div>
  );
}

export default GuardianResponseCenter;