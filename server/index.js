const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Notification = require("./models/Notification"); 

const app = express();

//MIDDLEWARE 
app.use(cors());
app.use(express.json());

// CONNECTION
const MONGODB_URI = "mongodb://127.0.0.1:27017/notif_db";

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("✅ Database Connected Successfully"))
  .catch((err) => console.error("❌ Database Connection Error:", err));




app.get("/api/notifications", async (req, res) => {
  try {
    const notifications = await Notification.find().sort({ createdAt: -1 });
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: "Error fetching notifications", error });
  }
});


app.patch("/api/notifications/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Notification.findByIdAndUpdate(
      id,
      { isRead: true },
      { new: true } 
    );
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Error updating notification", error });
  }
});

// DELETE 
app.delete("/api/notifications/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Notification.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "Notification not found" });
    }

    res.json({ message: "Notification deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting notification", error });
  }
});

// SEED DATA 

app.post("/api/notifications/seed", async (req, res) => {
  try {
    const newNotif = new Notification({
      text: `Alert: Activity detected at ${new Date().toLocaleTimeString()}`,
    });
    await newNotif.save();
    res.status(201).json(newNotif);
  } catch (error) {
    res.status(500).json({ message: "Error seeding notification", error });
  }
});


const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
