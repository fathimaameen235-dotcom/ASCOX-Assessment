import { useEffect, useState } from "react";
import SearchBar from "./SearchBar";
import UserCard from "./UserCard";

function UserList() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // API Fetch
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();
        setUsers(data);
        setFilteredUsers(data);
      } catch (error) {
        console.log("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Search
  const handleSearch = (value) => {
    const result = users.filter((user) =>
      user.name.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredUsers(result);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>User List Application</h2>

      <SearchBar onSearch={handleSearch} />

      {loading ? (
        <p style={styles.loading}>Loading users...</p>
      ) : filteredUsers.length > 0 ? (
        <div style={styles.grid}>
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      ) : (
        <p>No users found</p>
      )}
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial",
    textAlign: "center",
    padding: "20px",
  },
  title: {
    marginBottom: "20px",
  },
  loading: {
    color: "gray",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "15px",
    marginTop: "20px",
  },
};

export default UserList;