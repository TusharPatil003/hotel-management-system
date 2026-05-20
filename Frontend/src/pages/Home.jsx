import { useEffect, useState } from "react";

import DashboardCard from "../components/DashboardCard";
import RoomTable from "../components/RoomTable";
import BookingCard from "../components/BookingCard";

import API from "../services/api";

function Home() {

    const [rooms, setRooms] = useState([]);

    // GET ROOM DATA
    const getRooms = async () => {

        try {

            const response = await API.get("/rooms");

            console.log(response.data);

            setRooms(response.data);

        } catch (error) {

            console.log(error);

        }
    };

    // LOAD DATA
    useEffect(() => {

        getRooms();

    }, []);

    return (
        <div style={{ padding: "20px" }}>

            <h1>Dashboard</h1>

            <div
                style={{
                    display: "flex",
                    gap: "20px",
                    marginBottom: "20px",
                }}
            >

                <DashboardCard
                    title="Total Rooms"
                    value={rooms.length}
                />

                <DashboardCard
                    title="Booked Rooms"
                    value={
                        rooms.filter(
                            (room) => room.status === "Booked"
                        ).length
                    }
                />

                <DashboardCard
                    title="Available Rooms"
                    value={
                        rooms.filter(
                            (room) => room.status === "Available"
                        ).length
                    }
                />

            </div>

            <h2>Room Details</h2>

            <RoomTable rooms={rooms} />

            <h2 style={{ marginTop: "20px" }}>
                Recent Bookings
            </h2>

            <BookingCard
                name="Rahul Sharma"
                room="102"
            />

            <BookingCard
                name="Priya Verma"
                room="101"
            />

        </div>
    );
}

export default Home;



















// import DashboardCard from "../components/DashboardCard";
// import RoomTable from "../components/RoomTable";
// import BookingCard from "../components/BookingCard";

// const rooms = [
//   {
//     _id: 1,
//     roomNo: 101,
//     type: "Deluxe",
//     price: 2500,
//     status: "Available",
//   },

//   {
//     _id: 2,
//     roomNo: 102,
//     type: "Suite",
//     price: 4500,
//     status: "Booked",
//   },
// ];

// function Home() {
//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Dashboard</h1>

//       <div
//         style={{
//           display: "flex",
//           gap: "20px",
//           marginBottom: "20px",
//         }}
//       >
//         <DashboardCard title="Total Rooms" value="50" />
//         <DashboardCard title="Booked Rooms" value="18" />
//         <DashboardCard title="Available Rooms" value="32" />
//       </div>

//       <h2>Room Details</h2>

//       <RoomTable rooms={rooms} />

//       <h2 style={{ marginTop: "20px" }}>
//         Recent Bookings
//       </h2>

//       <BookingCard
//         name="Rahul Sharma"
//         room="102"
//       />

//       <BookingCard
//         name="Priya Verma"
//         room="101"
//       />
//     </div>
//   );
// }

// export default Home;