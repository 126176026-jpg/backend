const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

let events = [
  { id: 1, eventName: "Tech Fest", date: "2025-11-01", location: "Auditorium", description: "Annual technical event" },
  { id: 2, eventName: "Cultural Day", date: "2025-11-15", location: "Main Ground", description: "Cultural celebration" }
];

// ✅ Get all events
app.get("/events", (req, res) => res.json(events));

// ✅ Add new event
app.post("/events", (req, res) => {
  const newEvent = {
    id: events.length ? events[events.length - 1].id + 1 : 1,
    eventName: req.body.eventName,
    date: req.body.date,
    location: req.body.location,
    description: req.body.description
  };
  events.push(newEvent);
  res.json({ msg: "Event added successfully", event: newEvent });
});

// ✅ Update event
app.put("/events/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = events.findIndex(e => e.id === id);
  if (index === -1) return res.status(404).json({ msg: "Event not found" });

  const { eventName, date, location, description } = req.body;
  events[index] = { ...events[index], eventName, date, location, description };
  res.json({ msg: "Event updated successfully", event: events[index] });
});

// ✅ Delete event
app.delete("/events/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = events.findIndex(e => e.id === id);
  if (index === -1) return res.status(404).json({ msg: "Event not found" });

  const deleted = events.splice(index, 1);
  res.json({ msg: "Event deleted successfully", event: deleted });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`🎓 Campus Event Registration API running on port ${PORT}`));
