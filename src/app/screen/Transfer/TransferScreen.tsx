"use client"
import { useTransfer } from "./useTransfer";

const TransferPage = () => {
  const {
    connectWallet,
    handleSend,
    setAmount,
    setWalletAddress,
    setShowUSD,
    error,
    amount,
    walletAddress,
    showUSD,
    solPrice,
    loading,
  } = useTransfer();

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold text-center mb-4">Transfer SOL</h1>

      <div className="mb-4">
        <button
          onClick={connectWallet}
          className="w-full p-3 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          Connect Phantom Wallet
        </button>
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Amount (in SOL)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full p-3 border rounded-md mb-4"
        />
        <input
          type="text"
          placeholder="To Wallet Address"
          value={walletAddress}
          onChange={(e) => setWalletAddress(e.target.value)}
          className="w-full p-3 border rounded-md mb-4"
        />
      </div>

      <div className="mb-4">
        <label className="mr-2">Show USD Estimate</label>
        <input
          type="checkbox"
          checked={showUSD}
          onChange={() => setShowUSD((prev) => !prev)}
          className="h-5 w-5 text-green-500"
        />
        {showUSD && solPrice && (
          <p>Estimated Value: ${(Number(amount) * solPrice).toFixed(2)}</p>
        )}
      </div>

      <div>
        <button
          onClick={handleSend}
          className="w-full p-3 bg-green-500 text-white rounded-md"
          disabled={loading}
        >
          {loading ? "Sending..." : "Send SOL"}
        </button>
      </div>

      {error && <p className="text-red-500">{error}</p>}
    </div>
  );
};

export default TransferPage;
