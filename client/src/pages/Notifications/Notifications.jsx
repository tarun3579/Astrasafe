import {

  useEffect,
  useState,

} from "react";

import {

  getNotifications,
  markAsRead,

} from "../../api/notificationApi";

function Notifications() {

  const [notifications, setNotifications] =
    useState([]);

  /* LOAD */

  async function loadNotifications() {

    try {

      const data =
        await getNotifications();

      setNotifications(data);

    } catch (error) {

      console.log(error);

    }

  }

  useEffect(() => {

    loadNotifications();

  }, []);

  /* READ */

  async function handleRead(id) {

    try {

      await markAsRead(id);

      loadNotifications();

    } catch (error) {

      console.log(error);

    }

  }

  return (

    <div className="notifications-page">

      <div className="notifications-card">

        <h1>
          Notifications
        </h1>

        <div className="notifications-list">

          {notifications.map((notification) => (

            <div

              key={notification._id}

              className={`notification-item ${
                notification.read
                  ? "read"
                  : "unread"
              }`}

            >

              <h3>
                {notification.title}
              </h3>

              <p>
                {notification.message}
              </p>

              <span>
                Type:
                {" "}
                {notification.type}
              </span>

              {!notification.read && (

                <button
                  className="read-btn"
                  onClick={() =>
                    handleRead(notification._id)
                  }
                >
                  Mark as Read
                </button>

              )}

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Notifications;