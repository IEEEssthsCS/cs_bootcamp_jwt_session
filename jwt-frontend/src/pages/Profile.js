import { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function Profile() {
  const [data, setData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/profile")
      .then((res) => setData(res.data))
      .catch(() => {
        localStorage.removeItem("token");
        navigate("/");
      });
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Profile</h2>
      {data && <p>{data.message}</p>}
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Profile;
