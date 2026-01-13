# MERN Notification System

A real-time-ish notification system built with the MERN stack using a polling strategy.

## 🛠 Features
- **Polling:** React client fetches updates every 60 seconds using `setInterval`.
- **CRUD:** Fetch, Mark as Read, and Delete notifications.
- **Styling:** Tailwind CSS v4 for a modern, responsive UI.

## 🚀 API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/api/notifications` | Returns all notifications (newest first). |
| PATCH | `/api/notifications/:id` | Marks a notification as read. |
| DELETE | `/api/notifications/:id` | Removes a notification. |
| POST | `/api/notifications/seed` | Generates a test notification. |

## 📦 Tech Stack
- **Frontend:** Vite, React, Tailwind CSS v4, Axios.
- **Backend:** Node.js, Express.js.
- **Database:** MongoDB via Mongoose.