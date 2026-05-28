import {

  useEffect,
  useState,

} from "react";

import {

  getMessages,
  sendMessage,

} from "../../api/chatApi";

function EmergencyChat() {

  const [messages, setMessages] =
    useState([]);

  const [text, setText] =
    useState("");

  /* LOAD */

  async function loadMessages() {

    try {

      const data =
        await getMessages();

      setMessages(data);

    } catch (error) {

      console.log(error);

    }

  }

  useEffect(() => {

    loadMessages();

  }, []);

  /* SEND */

  async function handleSend(e) {

    e.preventDefault();

    if (!text.trim()) return;

    try {

      await sendMessage(text);

      setText("");

      loadMessages();

    } catch (error) {

      console.log(error);

    }

  }

  return (

    <div className="chat-container">

      <h2>
        Emergency Communication
      </h2>

      {/* CHAT BOX */}

      <div className="chat-box">

        {messages.map((msg) => (

          <div
            key={msg._id}
            className="chat-message"
          >

            <p>
              {msg.message}
            </p>

          </div>

        ))}

      </div>

      {/* INPUT */}

      <form
        className="chat-form"
        onSubmit={handleSend}
      >

        <input

          type="text"

          placeholder="Send emergency update..."

          value={text}

          onChange={(e) =>
            setText(e.target.value)
          }

        />

        <button type="submit">

          Send

        </button>

      </form>

    </div>
  );
}

export default EmergencyChat;