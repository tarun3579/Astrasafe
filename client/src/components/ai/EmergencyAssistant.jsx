import assistantResponses
from "../../ai/assistantResponses";

function EmergencyAssistant({

  safetyScore,

}) {

  /* DETERMINE LEVEL */

  let level = "safe";

  if (safetyScore <= 50) {

    level = "danger";

  } else if (safetyScore <= 80) {

    level = "moderate";

  }

  const responses =
    assistantResponses[level];

  return (

    <div className="assistant-container">

      <h2>
        AI Emergency Assistant
      </h2>

      {/* STATUS */}

      <div className="assistant-status">

        <h3>

          Current Safety Level:
          {" "}

          {level.toUpperCase()}

        </h3>

      </div>

      {/* AI RESPONSES */}

      <div className="assistant-grid">

        {responses.map(

          (response, index) => (

            <div
              key={index}
              className="assistant-card"
            >

              <p>
                {response}
              </p>

            </div>

          )

        )}

      </div>

    </div>
  );
}

export default EmergencyAssistant;