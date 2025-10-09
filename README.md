# EthLinks — Ethereum Interaction Prototype

EthLinks is a small prototype demonstrating simple interactions with Ethereum smart contracts. It contains mock data and examples for ERC‑20 token transfers, ERC‑20 approvals, and basic NFT minting flows. Use this project as a starting point for building a UI or backend that interacts with Ethereum contracts using Ethers.js or Web3.js.

## Key features

- Transfer ERC‑20 tokens between addresses
- Approve ERC‑20 allowances for third‑party spending
- Mint NFTs with a metadata URL
- Example contract addresses and JSON parameters for testing

## Quick start

1. Clone or open this repository in VS Code.
2. Connect a wallet (e.g., MetaMask) to your dApp or test script.
3. Use Ethers.js or Web3.js to call contract methods using the example addresses and parameters in this README.
4. Replace mock addresses and parameters with your contracts and real parameters before production use.

## Example mock data

| Contract Address                          | Method   | Parameters (JSON Array)                                                                                       |
|------------------------------------------|----------|----------------------------------------------------------------------------------------------------------------|
| 0x4B0897b0513fdc7C541B6d9D7E929C4e5364D2dB | transfer | [ "0xFaC21C837cA38f216a99beF44b9B29Ca25D82021", 5000 ]                                                         |
| 0xAf31E15D7B76C62D45C9eeE5fd3E8E5c483f7f0c | mintNFT  | ["https://example.com/nft/1234", "0xA43fE9F5334b2DE7C9e1F6E77B2C7E6e2B35734B"]                                |
| 0xdAC17F958D2ee523a2206206994597C13D831ec7 | approve  | ["0xE04f27EB70E025b7882Acae4CA7B80D95C1E5eB4", 100000]                                                        |
| 0xa16081F360e3847006Db660bae1c6d1b2e17Ec2A | transfer | ["0x6Ee50F3C1CC11b151afF7bd2Ee98b3A82c710Cfa", 2500]                                                         |
| 0x1234567890abcdef1234567890abcdef12345678 | transfer | ["0xabcdefabcdefabcdefabcdefabcdefabcdefabcd", 2000]                                                         |

Notes:
- Token amounts may require adjustment based on token decimals (e.g., multiply by 10^18 for 18‑decimal tokens).
- The NFT minting parameter order depends on the contract; verify ABI before calling.

## Architecture Flow

![alt text](public/image.png)

### Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Wallet Integration**: RainbowKit, Wagmi, Viem
- **Blockchain**: Ethereum-compatible networks
- **Styling**: Glassmorphism UI with animated backgrounds

## Development

### Prerequisites

- Node.js 18+
- MetaMask or compatible Web3 wallet

### Setup

```bash
npm install
npm run dev
```

### Usage

1. Fill in contract address, method name, and parameters
2. Click "Generate Link" to create shareable transaction URL
3. Share the link with others
4. Recipients click link, connect wallet, and execute transaction

## Security Considerations

- **Input Validation**: All contract addresses and parameters are validated
- **ABI Safety**: Uses minimal ABI with proper type checking
- **Network Security**: Transactions require user confirmation via wallet
- **No Private Keys**: App never handles or stores private keys

## Testing

Use public testnets for safe testing:

- **Sepolia**: Recommended for development
- **Goerli**: Alternative testnet
- **Local**: Hardhat/Ganache for local development

Replace mock addresses with actual deployed contracts on your chosen network.

## Contributing

We welcome contributions! Please:

1. Fork the repository
2. Create a feature branch
3. Submit a pull request with clear description
4. Ensure all tests pass

## Contributors

**Project Team:**

- **[Aakash-Sriram](https://github.com/Aakash-Sriram)** 
- **[Firespiko](https://github.com/Firespiko)**
- **[xchezi](https://github.com/xchezi)**
- **[Ajay-Subramani](https://github.com/Ajay-Subramani)**
  

## License

MIT License - see LICENSE file for details.
