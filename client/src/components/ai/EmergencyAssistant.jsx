import { useState } from "react";

import assistantResponses
from "../../ai/assistantResponses";

import {
  analyzeSituation,
} from "../../api/aiApi";

function EmergencyAssistant({

  safetyScore,

}) {

  const [message,
    setMessage] =

    useState("");

  const [aiResponse,
    setAiResponse] =

    useState("");

  const [loading,
    setLoading] =

    useState(false);

  /* DETERMINE LEVEL */

  let level = "safe";

  if (safetyScore <= 50) {

    level = "danger";

  } else if (safetyScore <= 80) {

    level = "moderate";

  }

  const responses =
    assistantResponses[level];

  /* AI ANALYSIS */

  async function handleAnalyze() {

    if (!message.trim()) {

      alert(
        "Please describe your situation"
      );

      return;

    }

    try {

      setLoading(true);

      const data =
        await analyzeSituation(
          message
        );

      setAiResponse(
        data.result
      );

    } catch (error) {

      console.log(error);

      setAiResponse(
        "AI service unavailable."
      );

    } finally {

      setLoading(false);

    }

  }

  return (

    <div className="assistant-container">

      <h2>
        AI Emergency Assistant
      </h2>

      {/* SAFETY STATUS */}

      <div className="assistant-status">

        <h3>

          Current Safety Level:
          {" "}

          {level.toUpperCase()}

        </h3>

      </div>

      {/* SAFETY SUGGESTIONS */}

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

      {/* AI ANALYZER */}

      <div
        style={{
          marginTop: "30px",
        }}
      >

        <h3>
          Describe Your Situation
        </h3>

        <textarea

          value={message}

          onChange={(e) =>
            setMessage(
              e.target.value
            )
          }

          placeholder="Example: I am walking alone at night and someone is following me."

          rows={5}

          style={{

            width: "100%",

            padding: "15px",

            borderRadius: "10px",

            marginTop: "10px",

            background:
              "#0f172a",

            color: "white",

            border:
              "1px solid #334155",

          }}

        />

        <button

          className="start-btn"

          onClick={handleAnalyze}

          style={{
            marginTop: "15px",
          }}

        >

          {loading
            ? "Analyzing..."
            : "Analyze Situation"}

        </button>

      </div>

      {/* AI RESPONSE */}

      {aiResponse && (

        <div
          className="assistant-card"
          style={{
            marginTop: "25px",
          }}
        >

          <h3>
            AI Analysis
          </h3>

          <p
            style={{
              marginTop: "10px",
              whiteSpace:
                "pre-wrap",
            }}
          >

            {aiResponse}

          </p>

        </div>

      )}

    </div>

  );
}

export default EmergencyAssistant;