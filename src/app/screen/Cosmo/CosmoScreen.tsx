"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

type Token = {
  name: string;
  symbol: string;
  uri: string;
  mint: string;
};

const CosmoScreen = () => {
  const [tokens, setTokens] = useState<Token[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // WebSocket connection to listen for new tokens
    const ws = new WebSocket("ws://127.0.0.1:8080/connect");

    ws.onmessage = (event) => {
      const newToken: Token = JSON.parse(event.data);
      setTokens((prevTokens) => [newToken, ...prevTokens]);
      setLoading(false);
    };

    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
      setError("Failed to connect to the WebSocket server.");
      setLoading(false);
    };

    return () => {
      ws.close();
    };
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold text-center mb-4">
        Cosmo - Live Feed of New Tokens 
      </h1>

      <div className="mb-4">
        <Link href="/transfer">
          <button className="w-full p-3 bg-blue-500 text-white rounded-md hover:bg-blue-600">
            Go to Transfer Page
          </button>
        </Link>
      </div>

      {loading && <p>Loading new tokens...</p>}

      {error && <p className="text-red-500">{error}</p>}

      {/* Grid Container with responsiveness */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {tokens.map((token, index) => (
          <div
            key={index}
            className="p-4 border rounded-lg shadow-md bg-gray-800 text-white"
          >
            {/* Optionally include an image here */}
            {/* <Image
              src={token.uri}
              alt={token.name}
              className="w-full h-32 object-cover rounded-md mb-2"
              width={128}
              height={128}
            /> */}
            <h3 className="text-xl font-semibold">{token.name}</h3>
            <p className="text-sm text-gray-400">{token.symbol}</p>
            
            {/* Token mint address, ensure it doesn't exceed container */}
            <p className="text-xs text-gray-500 break-words truncate">
              {token.mint}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CosmoScreen;
