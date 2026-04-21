import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import UserCard from "./components/UserCard";
import Loader from "./components/Loader";

function UserList() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();

        setUsers(data);
        setFilteredUsers(data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleSearch = (value) => {
    const search = value.toLowerCase().trim();

    if (search === "") {
      setFilteredUsers(users);
      return;
    }

    const result = users.filter((user) =>
      user.name.toLowerCase().includes(search)
    );

    setFilteredUsers(result);
  };

  return (
    <div className="app">
      <h1>User Directory</h1>

      <SearchBar onSearch={handleSearch} />

      {loading ? (
        <Loader />
      ) : (
        <>
          <p>
            Showing {filteredUsers.length} of {users.length} users
          </p>

          <div className="user-grid">
            {filteredUsers.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default UserList;