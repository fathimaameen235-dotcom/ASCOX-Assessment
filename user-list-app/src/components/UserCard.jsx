import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

function UserCard({ user }) {
  if (!user) return null;

  return (
    <div className="card">
      <div className="card-content">
        <div className="avatar">
          <FaUser />
        </div>

        <div>
          <h3>{user?.name}</h3>
          <p><FaEnvelope /> {user?.email}</p>
          <p><FaMapMarkerAlt /> {user?.address?.city || user?.city || "No City"}</p>
        </div>
      </div>

      <p><FaPhone /> {user?.phone}</p>
    </div>
  );
}

export default UserCard;