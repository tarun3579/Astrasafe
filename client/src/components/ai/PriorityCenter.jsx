import {

  calculatePriority,

} from "../../utils/priorityEngine";

function PriorityCenter({

  safetyScore,

}) {

  /* DEMO VALUES */

  const anomalyDetected =

    safetyScore < 60;

  const sosTriggered =

    safetyScore < 40;

  const priority =

    calculatePriority(

      safetyScore,
      anomalyDetected,
      sosTriggered

    );

  return (

    <div className="priority-container">

      <h2>
        AI Emergency Priority Center
      </h2>

      {/* PRIORITY STATUS */}

      <div className="priority-status">

        <h3>

          Priority Level:
          {" "}

          {priority.level.toUpperCase()}

        </h3>

      </div>

      {/* DETAILS */}

      <div className="priority-grid">

        <div className="priority-card">

          <h3>
            Priority Score
          </h3>

          <p>

            {priority.score}
            /100

          </p>

        </div>

        <div className="priority-card">

          <h3>
            AI Analysis
          </h3>

          <p>
            {priority.message}
          </p>

        </div>

      </div>

      {/* ALERT */}

      {priority.level !== "safe" && (

        <div className="priority-alert">

          🚨
          {" "}

          {priority.message}

        </div>

      )}

    </div>
  );
}

export default PriorityCenter;