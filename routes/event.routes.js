const express = require("express");
const { ObjectId } = require("mongodb");
const multer = require("multer");
const { getDB } = require("../db");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

/**
 * GET Event by ID
 * /events?id=:event_id
 */
router.get("/events", async (req, res) => {
  const db = getDB();

  if (req.query.id) {
    const event = await db.collection("events").findOne({
      _id: new ObjectId(req.query.id),
    });
    return res.json(event);
  }

  // Latest events with pagination
  const { type, limit = 5, page = 1 } = req.query;

  if (type === "latest") {
    const events = await db
      .collection("events")
      .find({ type: "event" })
      .sort({ schedule: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .toArray();

    return res.json(events);
  }
});

/**
 * CREATE Event
 * POST /events
 */
router.post("/events", upload.single("image"), async (req, res) => {
  const db = getDB();

  const event = {
    type: "event",
    uid: Number(req.body.uid),
    name: req.body.name,
    tagline: req.body.tagline,
    schedule: new Date(req.body.schedule),
    description: req.body.description,
    moderator: req.body.moderator,
    category: req.body.category,
    sub_category: req.body.sub_category,
    rigor_rank: Number(req.body.rigor_rank),
    attendees: [],
    files: {
      image: req.file?.path || null,
    },
    createdAt: new Date(),
  };

  const result = await db.collection("events").insertOne(event);
  res.json({ event_id: result.insertedId });
});

/**
 * UPDATE Event
 * PUT /events/:id
 */
router.put("/events/:id", upload.single("image"), async (req, res) => {
  const db = getDB();

  const updateData = {
    ...req.body,
    schedule: new Date(req.body.schedule),
  };

  if (req.file) {
    updateData.files = { image: req.file.path };
  }

  await db.collection("events").updateOne(
    { _id: new ObjectId(req.params.id) },
    { $set: updateData }
  );

  res.json({ message: "Event updated successfully" });
});

/**
 * DELETE Event
 * DELETE /events/:id
 */
router.delete("/events/:id", async (req, res) => {
  const db = getDB();

  await db.collection("events").deleteOne({
    _id: new ObjectId(req.params.id),
  });

  res.json({ message: "Event deleted successfully" });
});

module.exports = router;
