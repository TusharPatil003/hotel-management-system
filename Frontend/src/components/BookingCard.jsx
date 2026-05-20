function BookingCard({ name, room }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "15px",
        marginTop: "10px",
      }}
    >
      <h3>{name}</h3>
      <p>Room: {room}</p>
    </div>
  );
}

export default BookingCard;