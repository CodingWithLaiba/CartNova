import { useEffect, useState } from "react";
import { getHealth } from "../api/client";

function Home() {
  const [apiStatus, setApiStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    async function checkApi() {
      try {
        const data = await getHealth();
        setApiStatus(data.status);
      } catch (err) {
        setApiStatus("error");
        setError(err.message);
      }
    }

    checkApi();
  }, []);

  return (
    <main className="home">
      <h1>Welcome to CartNova</h1>

      <p>Your local grocery marketplace.</p>

      <div id="api-status">
        {apiStatus === "loading" && (
          <p>Connecting to API...</p>
        )}

        {apiStatus === "ok" && (
          <p>API Status: {apiStatus}</p>
        )}

        {apiStatus === "error" && (
          <p>API Connection Failed: {error}</p>
        )}
      </div>
    </main>
  );
}

export default Home;
