function UserCard({ user }) {
  return (
    <div style={styles.card}>
      <h3>{user.name}</h3>
      <p>Email: {user.email}</p>
      <p>City: {user.address.city}</p>
    </div>
  );
}

const styles = {
  card: {
    padding: "15px",
    borderRadius: "10px",
    background: "#f4f4f4",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    textAlign: "left",
  },
};

export default UserCard;