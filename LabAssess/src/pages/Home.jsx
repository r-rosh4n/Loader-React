import { useEffect, useState } from "react";

function Home() {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      });

  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <h1>API Data Fetching</h1>

      <input
        type="text"
        placeholder="Search user..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {
        loading ? (
          <div className="loader"></div>
        ) : (
          <div className="card-container">

            {
              filteredUsers.map((user) => (
                <div className="card" key={user.id}>

                  <h2>{user.name}</h2>

                  <p>{user.email}</p>

                  <p>{user.phone}</p>

                </div>
              ))
            }

          </div>
        )
      }

    </div>
  );
}

export default Home;