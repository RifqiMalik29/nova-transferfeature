import { useEffect, useState } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import {
  Connection,
  PublicKey,
  Transaction,
  SystemProgram,
} from "@solana/web3.js";
import { toast } from "react-toastify";

const solAddressRegex = /^[A-Za-z1-9]{32,44}$/;

const connection = new Connection("https://devnet.helius-rpc.com/?api-key=0f803376-0189-4d72-95f6-a5f41cef157d", "confirmed");
const heliusRpcUrl = "https://devnet.helius-rpc.com";
const apiKey = "0f803376-0189-4d72-95f6-a5f41cef157d";

export const useTransfer = () => {
  const [error, setError] = useState<string | null>(null);
  const [amount, setAmount] = useState<string>("");
  const [walletAddress, setWalletAddress] = useState<string>("");
  const [showUSD, setShowUSD] = useState<boolean>(false);
  const [solPrice, setSolPrice] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const wallet = useWallet();

  const isValidSolanaAddress = (address: string) => {
    return solAddressRegex.test(address);
  };

  const handleSend = async () => {
    if (!walletAddress || !amount || isNaN(Number(amount))) {
      toast.error("Please provide valid inputs");
      return;
    }

    if (!isValidSolanaAddress(walletAddress)) {
      toast.error("Invalid Solana wallet address");
      return;
    }

    if (!wallet.publicKey) {
      toast.error("Wallet is not connected!");
      return;
    }

    const recipient = new PublicKey(walletAddress);
    const lamports = Number(amount) * 1e9;
    const { blockhash } = await connection.getRecentBlockhash();


    const transaction = new Transaction().add(
      SystemProgram.transfer({
        fromPubkey: wallet.publicKey,
        toPubkey: recipient,
        lamports: lamports,
      })
    );
    transaction.recentBlockhash = blockhash;
    transaction.feePayer = wallet.publicKey;

    console.log(wallet);

    try {
      setLoading(true);
      const signature = await wallet.sendTransaction(transaction, connection);
      await connection.confirmTransaction(signature);

      const sendToHelius = await fetch(`${heliusRpcUrl}/?api-key=${apiKey}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "sendTransaction",
          params: [signature],
        }),
      });

      const heliusResponse = await sendToHelius.json();
      if (heliusResponse.result) {
        toast.success("Transaction successfully sent to Helius!");
      } else {
        toast.error("Transaction failed: " + heliusResponse.error.message);
      }
    } catch (err) {
      if (err instanceof Error) {
        toast.error("Transaction failed: " + err.message);
      } else {
        toast.error("Transaction failed: An unknown error occurred.");
      }
    } finally {
      setLoading(false);
    }
  };

  const connectWallet = async () => {
    if (!wallet.connected) {
      try {
        await wallet.connect();
        toast.success("Wallet connected successfully!");
      } catch (err) {
        setError("Failed to connect to Phantom wallet.");
        toast.error("Wallet connection failed");
      }
    }
  };

  const fetchSolPrice = async () => {
    const response = await fetch(
      "https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd"
    );
    const data = await response.json();
    setSolPrice(data.solana.usd);
  };

  useEffect(() => {
    fetchSolPrice();
  }, []);

  return {
    connectWallet,
    handleSend,
    setAmount,
    setWalletAddress,
    setShowUSD,
    setLoading,
    error,
    amount,
    walletAddress,
    showUSD,
    solPrice,
    loading,
  };
};
