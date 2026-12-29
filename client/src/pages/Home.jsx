import { useEffect, useState } from "react";
import { getHealth, getVersion } from "../api/client";

function Home() {
  const [apiStatus, setApiStatus] = useState("loading");
  const [healthError, setHealthError] = useState("");
  const [apiVersion, setApiVersion] = useState("");
  const [versionError, setVersionError] = useState("");

  useEffect(() => {
    async function checkHealth() {
      try {
        const data = await getHealth();
        setApiStatus(data.status);
      } catch (err) {
        setApiStatus("error");
        setHealthError(err.message);
      }
    }

    async function checkVersion() {
      try {
        const data = await getVersion();
        setApiVersion(data.version);
      } catch (err) {
        setVersionError(err.message);
      }
    }

    checkHealth();
    checkVersion();
  }, []);

  return (
    <main className="home">
      <h1>Welcome to CartNova</h1>
      <p>Your local grocery marketplace.</p>

      <div id="api-status">
        {apiStatus === "loading" && <p>Connecting to API...</p>}

        {apiStatus === "ok" && <p>API Status: {apiStatus}</p>}

        {apiStatus === "error" && (
          <p>API Connection Failed: {healthError}</p>
        )}
      </div>

      <div id="api-version">
        {apiVersion && <p>API Version: {apiVersion}</p>}

        {versionError && (
          <p>Version unavailable: {versionError}</p>
        )}
      </div>
    </main>
  );
}

export default Home;
