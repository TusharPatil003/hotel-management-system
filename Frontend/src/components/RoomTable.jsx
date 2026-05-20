function RoomTable({ rooms }) {
  return (
    <table border="1" cellPadding="10" width="100%">
      <thead>
        <tr>
          <th>Room No</th>
          <th>Type</th>
          <th>Price</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        {rooms.map((room) => (
          <tr key={room._id}>
            <td>{room.roomNo}</td>
            <td>{room.type}</td>
            <td>₹{room.price}</td>
            <td>{room.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default RoomTable;