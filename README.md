# Nova Frontend Solana Transfer Feature

This project provides a frontend interface for transferring SOL (Solana) between wallets. It allows users to view live feeds of new Solana tokens and transfer SOL using the Phantom Wallet.

## Table of Contents

* [Project Overview](#project-overview)
* [Technologies Used](#technologies-used)
* [Installation](#installation)
* [Usage](#usage)
* [Features](#features)
* [License](#license)

## Project Overview

The **Nova Frontend Solana Transfer Feature** consists of two main pages:

1. **Cosmo Page**: Displays a live feed of new Solana tokens being created. Tokens are fetched in real-time from the backend using WebSocket.
2. **Transfer Page**: Allows users to transfer SOL from their Phantom wallet to another wallet. It includes an amount input, wallet address field, and an option to view the estimated value in USD.

The application communicates with the backend over WebSocket to listen for new tokens and allows users to send transactions using the Solana web3 library.

## Technologies Used

* **Frontend**:

  * React
  * Next.js
  * TypeScript
  * Tailwind CSS
  * WebSocket for real-time data
  * Phantom Wallet Adapter
* **Backend**:

  * Golang (GO)
  * Solana RPC

## Installation

### Prerequisites

* **Node.js** version 16.x or later
* **Yarn** or **npm** (package managers)
* **Solana Phantom Wallet** browser extension
* **GO** for backend (make sure the backend server is up and running)

### Steps

1. Clone the repository:

   ```bash
   git clone https://github.com/RifqiMalik29/nova-transferfeature.git
   cd nova-transferfeature
   ```

2. Install frontend dependencies:

   ```bash
   npm install
   # or
   yarn install
   ```

3. Setup and run the backend. Follow the instructions provided in the [backend repository](https://github.com/u289-bit/trialtask).

4. Start the frontend:

   ```bash
   npm run dev
   # or
   yarn dev
   ```

   The app will now be running at [http://localhost:3000](http://localhost:3000).

## Usage

1. **Cosmo Page**: The page will display a live feed of new tokens minted on the Solana blockchain.
2. **Transfer Page**:

   * Connect your Phantom wallet.
   * Input the amount of SOL you want to send.
   * Provide the recipient's wallet address.
   * Optionally, view the estimated value in USD.
   * Click the **Send SOL** button to send the transaction. Once the transaction is sent, you will receive a confirmation message.

## Features

* Real-time token feed from the backend via WebSocket.
* Transfer SOL between wallets using Phantom Wallet.
* Show estimated value of SOL in USD via the CoinGecko API.
* Transaction confirmation and error handling with toast notifications.
