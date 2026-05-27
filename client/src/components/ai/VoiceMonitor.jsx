import {

  useEffect,
  useState,

} from "react";

import {
  detectPanic,
} from "../../utils/voiceDetection";

function VoiceMonitor({ onPanic }) {

  const [listening, setListening] =
    useState(false);

  const [transcript, setTranscript] =
    useState("");

  const [panicDetected, setPanicDetected] =
    useState(false);

  const [sosTriggered, setSosTriggered] =
    useState(false);

  useEffect(() => {

    const SpeechRecognition =

      window.SpeechRecognition ||

      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {

      alert(
        "Speech Recognition not supported"
      );

      return;
    }

    const recognition =
      new SpeechRecognition();

    recognition.continuous = true;

    recognition.interimResults = true;

    recognition.lang = "en-US";

    /* RESULT */

    recognition.onresult = (event) => {

      let text = "";

      for (

        let i = 0;

        i < event.results.length;

        i++

      ) {

        text +=
          event.results[i][0].transcript;

      }

      setTranscript(text);

      /* DETECT PANIC */

      if (
        detectPanic(text) &&
        !sosTriggered
      ) {

        setPanicDetected(true);

        setSosTriggered(true);

        /* AUTO SOS */

        if (onPanic) {

          onPanic();

        }

      }

    };

    /* START LISTENING */

    if (listening) {

      recognition.start();

    }

    /* CLEANUP */

    return () => {

      recognition.stop();

    };

  }, [listening, onPanic, sosTriggered]);

  /* RESET */

  function resetMonitoring() {

    setTranscript("");

    setPanicDetected(false);

    setSosTriggered(false);

  }

  return (

    <div className="voice-monitor">

      <h2>
        AI Voice Monitoring
      </h2>

      {/* BUTTON */}

      <button

        className={
          listening
            ? "stop-btn"
            : "start-btn"
        }

        onClick={() =>
          setListening(!listening)
        }

      >

        {listening
          ? "Stop Monitoring"
          : "Start Monitoring"}

      </button>

      {/* STATUS */}

      <div className="voice-status">

        <p>

          Status:
          {" "}

          {listening
            ? "Listening 🎤"
            : "Inactive"}

        </p>

      </div>

      {/* TRANSCRIPT */}

      <div className="transcript-box">

        <h3>
          Live Transcript
        </h3>

        <p>
          {transcript || "No speech yet"}
        </p>

      </div>

      {/* PANIC ALERT */}

      {panicDetected && (

        <div className="panic-alert">

          🚨 Panic Keywords Detected!

        </div>

      )}

      {/* AUTO SOS */}

      {sosTriggered && (

        <div className="auto-sos-alert">

          🚨 Automatic SOS Activated

        </div>

      )}

      {/* RESET */}

      {(panicDetected || sosTriggered) && (

        <button
          className="auth-btn"
          style={{
            marginTop: "20px",
          }}
          onClick={resetMonitoring}
        >
          Reset AI Monitor
        </button>

      )}

    </div>
  );
}

export default VoiceMonitor;