import { useState } from "react";

function PushNotification() {

  const [permission,
    setPermission] =

    useState(Notification.permission);

  async function enableNotifications() {

    try {

      /* CHECK SUPPORT */

      if (!("Notification" in window)) {

        alert(
          "Browser does not support notifications"
        );

        return;

      }

      /* REQUEST */

      const result =

        await Notification.requestPermission();

      setPermission(result);

      console.log(
        "Permission:",
        result
      );

      /* SUCCESS */

      if (result === "granted") {

       new Notification(

  "🚨 AstraSafe Emergency",

  {

    body:
      "Emergency monitoring activated",

    icon:
      "https://cdn-icons-png.flaticon.com/512/564/564619.png",

  }

);

      }

      /* DENIED */

      else if (result === "denied") {

        alert(
          "Notifications denied"
        );

      }

    } catch (error) {

      console.log(error);

    }

  }

  return (

    <div className="push-container">

      <h2>
        Emergency Notifications
      </h2>

      <p>

        Current Status:
        {" "}

        {permission}

      </p>

      <button

        className="start-btn"

        onClick={enableNotifications}

      >

        Enable Notifications

      </button>

    </div>

  );
}

export default PushNotification;