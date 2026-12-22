const express = require("express");
const router = express.Router();

const Item = require("../models/Item");
const Claim = require("../models/Claim");

// GET all items with search and filters
router.get("/", async (req, res) => {
  try {
    const { search, category, type, location } = req.query;
    const filter = {};

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } }
      ];
    }

    if (category) filter.category = category;
    if (type) filter.type = type;
    if (location) filter.location = location;

    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch items." });
  }
});

// POST a new lost or found item
router.post("/", async (req, res) => {
  try {
    const {
      title, description, category, type,
      location, contactName, contactEmail
    } = req.body;

    if (!title || !description || !category || !type ||
        !location || !contactName || !contactEmail) {
      return res.status(400).json({ message: "All fields are required." });
    }

    if (!["Lost", "Found"].includes(type)) {
      return res.status(400).json({ message: "Invalid item type." });
    }

    const item = await Item.create(req.body);
    res.status(201).json(item);
  } catch (error) {
    res.status(400).json({ message: "Could not create item." });
  }
});

// GET one item
router.get("/:id", async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found." });
    }

    res.json(item);
  } catch (error) {
    res.status(400).json({ message: "Invalid item ID." });
  }
});

// POST a recovery claim
router.post("/:id/claims", async (req, res) => {
  try {
    const { claimantName, claimantEmail, message } = req.body;

    if (!claimantName || !claimantEmail || !message) {
      return res.status(400).json({ message: "All claim fields are required." });
    }

    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: "Item not found." });
    }

    if (item.status !== "Open") {
      return res.status(400).json({ message: "This item is no longer open for claims." });
    }

    const claim = await Claim.create({
      item: item._id,
      claimantName,
      claimantEmail,
      message
    });

    res.status(201).json(claim);
  } catch (error) {
    res.status(400).json({ message: "Could not submit claim." });
  }
});

// PATCH item status
router.patch("/:id/status", async (req, res) => {
  try {
    const allowedStatuses = ["Open", "Claimed", "Recovered", "Returned"];
    const { status } = req.body;

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status." });
    }

    const item = await Item.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!item) {
      return res.status(404).json({ message: "Item not found." });
    }

    res.json(item);
  } catch (error) {
    res.status(400).json({ message: "Could not update item status." });
  }
});

module.exports = router;