import {

  useEffect,
  useState,

} from "react";

import {
  detectPanic,
} from "../../utils/voiceDetection";

function VoiceMonitor() {

  const [listening, setListening] =
    useState(false);

  const [transcript, setTranscript] =
    useState("");

  const [panicDetected, setPanicDetected] =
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

      if (detectPanic(text)) {

        setPanicDetected(true);

      }

    };

    /* START */

    if (listening) {

      recognition.start();

    }

    /* CLEANUP */

    return () => {

      recognition.stop();

    };

  }, [listening]);

  return (

    <div className="voice-monitor">

      <h2>
        AI Voice Monitoring
      </h2>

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

      <div className="voice-status">

        <p>

          Status:
          {" "}

          {listening
            ? "Listening 🎤"
            : "Inactive"}

        </p>

      </div>

      <div className="transcript-box">

        <h3>
          Live Transcript
        </h3>

        <p>
          {transcript || "No speech yet"}
        </p>

      </div>

      {panicDetected && (

        <div className="panic-alert">

          🚨 Panic Keywords Detected!

        </div>

      )}

    </div>
  );
}

export default VoiceMonitor;