const express = require("express");

const router = express.Router();

const {
    getRooms,
    addRoom,
} = require("../controllers/roomController");

// GET Rooms
router.get("/", getRooms);

// ADD Room
router.post("/add", addRoom);

module.exports = router;