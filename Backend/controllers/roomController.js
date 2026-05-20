const Room = require("../models/Room");

// Get All Rooms
const getRooms = async (req, res) => {
    try {
        const rooms = await Room.find();

        res.status(200).json(rooms);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// Add Room
const addRoom = async (req, res) => {
    try {
        const { roomNo, type, price, status } = req.body;

        const room = new Room({
            roomNo,
            type,
            price,
            status,
        });

        const savedRoom = await room.save();

        // res.status(201).json(savedRoom);
        res.status(201).json({
            success: true,
            message: "Room added successfully",
            data: room,
        });
    } catch (error) {
        res.status(400).json({
            message: error.message,
        });
    }
};

module.exports = {
    getRooms,
    addRoom,
};