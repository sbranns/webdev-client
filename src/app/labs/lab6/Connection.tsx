"use client";

import { useState } from "react";
import * as client from "./client";

type ConnectionStatus = {
  mongo: boolean;
  database: string;
  note: string;
};

export default function Connection() {
  const [status, setStatus] = useState<ConnectionStatus | null>(null);

  const getStatus = async () => {
    const data = await client.getConnectionStatus();
    setStatus(data);
  };

  return (
    <div>
      <h2>Connection</h2>
      <button onClick={getStatus}>Read connection status</button>
      {status && <pre>{JSON.stringify(status, null, 2)}</pre>}
    </div>
  );
}
