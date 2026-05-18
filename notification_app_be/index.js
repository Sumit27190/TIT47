const express = require("express");

const Log = require("../logging_middleware");

const app = express();

app.use(express.json());

let notifications = [];



app.use(async (req, res, next) => {

  await Log(
    "backend",
    "info",
    "middleware",
    `${req.method} request received on ${req.url}`
  );

  next();
});


app.post("/api/notifications", async (req, res) => {

  try {

    const {
      userId,
      title,
      message
    } = req.body;

    const notification = {
      id: notifications.length + 1,
      userId,
      title,
      message,
      status: "unread"
    };

    notifications.push(notification);

    await Log(
      "backend",
      "info",
      "controller",
      `Notification created for user ${userId}`
    );

    res.status(201).json({
      success: true,
      notification
    });

  } catch (error) {

    await Log(
      "backend",
      "error",
      "handler",
      error.message
    );

    res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });

  }
});


app.get("/api/notifications/:userId", async (req, res) => {

  try {

    const data = notifications.filter(
      n => n.userId === req.params.userId
    );

    await Log(
      "backend",
      "info",
      "service",
      `Fetched notifications for user ${req.params.userId}`
    );

    res.json(data);

  } catch (error) {

    await Log(
      "backend",
      "error",
      "handler",
      error.message
    );

    res.status(500).json({
      success: false
    });

  }
});

  
app.delete("/api/notifications/:id", async (req, res) => {

  try {

    const id = parseInt(req.params.id);

    const index = notifications.findIndex(
      n => n.id === id
    );

    if (index === -1) {

      await Log(
        "backend",
        "warn",
        "controller",
        `Notification ${id} not found`
      );

      return res.status(404).json({
        success: false,
        message: "Notification not found"
      });

    }

    const deletedNotification = notifications[index];

    notifications.splice(index, 1);

    await Log(
      "backend",
      "info",
      "controller",
      `Notification deleted for user ${deletedNotification.userId}`
    );

    res.status(200).json({
      success: true,
      message: "Notification deleted successfully"
    });

  } catch (error) {

    await Log(
      "backend",
      "error",
      "handler",
      error.message
    );

    res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });

  }

});

app.listen(3000, async () => {

  console.log("Server Running");

  await Log(
    "backend",
    "info",
    "service",
    "Notification service started"
  );

});


