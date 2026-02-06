import { useEffect } from "react";
import "./App.css";

function App() {
  const params = new URLSearchParams(window.location.search);
  const appCode = params.get("app_code");

  useEffect(() => {
    if (appCode) {
      navigator.clipboard.writeText(appCode);
    }
  }, [appCode]);

  const copyAppCode = () => {
    if (appCode) {
      navigator.clipboard.writeText(appCode);
    }
  };

  if (!appCode) {
    return (
      <div>
        <h3>Something went wrong</h3>
        <div>
          <p>
            The `app_code` parameter was not found in the URL. Please try again.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h3>Successfully authenticated!</h3>
      <div>
        <button onClick={copyAppCode}>Copy code</button>
        <div style={{ marginTop: "4px", fontSize: "12px" }}>
          Return to the app to continue.
        </div>
      </div>
    </div>
  );
}

export default App;
