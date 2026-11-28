"use client";

import { useState } from "react";
import axios from "axios";
import * as client from "./client";

export default function ConnectionStatus() {
  const [output, setOutput] = useState("Click to read the connection status.");
  const readStatus = async () => {
    try {
      const status = await client.fetchConnectionStatus();
      setOutput(JSON.stringify(status, null, 2));
    } catch (error) {
      setOutput(
        axios.isAxiosError(error)
          ? `Unable to reach the server: ${error.message}`
          : "Unable to reach the server",
      );
    }
  };
  return (
    <div id="wd-lab6-connection">
      <h3>MongoDB connection</h3>
      <p>
        Students set <code>DATABASE_CONNECTION_STRING</code> on Express. This
        demo checks the server&apos;s database connection status.
      </p>
      <button
        type="button"
        id="wd-lab6-status"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        onClick={readStatus}
      >
        Read connection status
      </button>
      <pre
        id="wd-lab6-status-output"
        className="mt-2 max-w-lg rounded bg-neutral-100 p-2 text-sm"
      >
        {output}
      </pre>
      <hr />
    </div>
  );
}
