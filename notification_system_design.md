# Logging_middleware

## http://4.224.186.213/evaluation-service/logs

##   
`{
        stack,
        level,
        package: pkg,
        message
      },
      {
        headers: {
          Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMzUxMDIwNy5kaXRAZHlwdnAuZWR1LmluIiwiZXhwIjoxNzc5MTAyNDA0LCJpYXQiOjE3NzkxMDE1MDQsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiIxOGEyZDUxYy1hNjdmLTQ5NDktYjNhYS03NTUwNTQ1OWIzMWMiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJzdW1pdCBrYXBzZSIsInN1YiI6ImQ1MTY5MDg4LTdlYWMtNGFlNi1hYWY4LTAxMGQ2MTFkM2FjNyJ9LCJlbWFpbCI6IjIzNTEwMjA3LmRpdEBkeXB2cC5lZHUuaW4iLCJuYW1lIjoic3VtaXQga2Fwc2UiLCJyb2xsTm8iOiJ0aXQ0NyIsImFjY2Vzc0NvZGUiOiJmekVRU1EiLCJjbGllbnRJRCI6ImQ1MTY5MDg4LTdlYWMtNGFlNi1hYWY4LTAxMGQ2MTFkM2FjNyIsImNsaWVudFNlY3JldCI6InlBUFdXWFJhWEVudk1YSmUifQ.d7ZEf2_hzCcm2T2FHmudVHsQ56HL9jZleyEBdD57ihQ",
          "Content-Type": "application/json"
        }
      }`

# Stage 1

## API Endpoints
###  POST http://localhost:3000/api/notifications
### This Endpoint is for Creating a notification
### Request
` 
{
  "userId": "ABC1",
  "title": "Notification 1",
  "message": "This is a notification"
} 
`

### Response
`
{
    "success": true,
    "notification": {
        "id": 3,
        "userId": "ABC1",
        "title": "Notification 2",
        "message": "This is a notification",
        "status": "unread"
    }
}
`
---


###  GET http://localhost:3000/api/notifications/ABC1

### This Endpoint is for Fetching notification as per userId


### Response
`
[
    {
        "id": 2,
        "userId": "ABC1",
        "title": "Notification 1",
        "message": "This is a notification",
        "status": "unread"
    },
    {
        "id": 3,
        "userId": "ABC1",
        "title": "Notification 2",
        "message": "This is a notification",
        "status": "unread"
    }
]
`

---
---

###  DELETE http://localhost:3000/api/notifications/1
### This Endpoint is for Deleting a notification

### Response

`
{
    "success": true,
    "message": "Notification deleted successfully"
}
`

---


# Stage 2


# Persistent Storage Design

To reliably store notifications and support scalability, a database is required instead of temporary in-memory arrays that is used.

---

# Recommended Database


The recommended database for the Notification System is MongoDB.

---


MongoDB is suitable because:

- Flexible schema support
- Easy horizontal scaling
- High read/write performance
- Fast development for REST APIs
- Suitable for real-time notification systems

Notifications may evolve in future with fields like:

- priority
- notification type
- read timestamps
- device information
- metadata

MongoDB handles schema flexibility efficiently.

---

# Notification Collection Schema

## notifications Collection

`{
  "_id": "ObjectId",
  "userId": "ABC1",
  "title": "Notification 1",
  "message": "This is a notification",
  "status": "unread",
  "createdAt": "2026-05-18T10:30:00Z"
}`



---


```
const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({

  userId: {
    type: String,
    required: true
  },

  title: {
    type: String,
    required: true
  },

  message: {
    type: String,
    required: true
  },

  status: {
    type: String,
    enum: ["read", "unread"],
    default: "unread"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model(
  "Notification",
  notificationSchema
);
```

## Problem as data volume increases

### Slow Query Performance
- use indexing

### No of Read requests incresases 
- Using a catching tool