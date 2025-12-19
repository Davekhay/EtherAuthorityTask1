# Blockchain Internship - Phase 1 Submission
**Date:** December 19, 2025  
**Network:** Sepolia Testnet  
**Frameworks:** Foundry (Smart Contracts) & React 19 (Frontend)

## 📊 Project Dashboard
![Dashboard Preview](./dashboard.png)

## 🚀 Overview
This repository contains the first phase of the blockchain internship, featuring 9 verified smart contracts deployed on the Sepolia Testnet and a React-based registry dashboard for easy interaction.

---

## 📜 Deployed Smart Contracts
All contracts were compiled and deployed using **Foundry**.

| Contract Name | Sepolia Contract Address |
| :--- | :--- |
| 👋 HelloWorld | `0x9ed344b920b9fd86e16ee4a2ce258c6d1037c635` |
| 🔢 Counter | `0x99cc7e19904e634c203a791a1574ee684efe05a7` |
| 💾 SimpleStorage | `0x3a28997591f6a3037f52f951933728f1e7cf3413` |
| 👑 Ownable | `0x2a6ad0040b746d73f91abf22e58001fbdbd1b682` |
| 💸 EtherTransfer | `0xcaa957d731358f15d3d5931ee15393cbdca39bde` |
| 🛡️ AccountOwnership | `0xcb478d1c1f505c0d9fb981f543edd6b8faab4a60` |
| 🎓 StudentRegistration | `0x63cfe82400802e8ca9c95814c469746adfe0f4c6` |
| 🗳️ Voting | `0x10ad94d5cdabb9952d3cdb31bcdf3b01c5565065` |
| 📊 InternshipStatus | `0x0e2887e285a7e1a6bccde16b1ec4427b9d9655a4` |

---

## 🛠️ Tech Stack
- **Smart Contracts:** Solidity, Foundry (Forge/Cast)
- **Frontend:** React 19, Vite
- **Styling:** Custom CSS with Glassmorphism UI
- **Deployment:** Sepolia Testnet

## 📂 Repository Structure
- `/Contracts`: Foundry project containing source code, scripts, and tests.
- `/react-week1`: Vite + React frontend dashboard code.
- `dashboard.png`: Visual preview of the live registry.

## 🧠 AI Foundations
This project integrates core AI concepts to prepare for future intelligent contract interactions.

* **Artificial Intelligence (AI):** The broad concept of machines acting in ways that simulate human intelligence (problem-solving, reasoning).
* **Machine Learning (ML):** A subset of AI where systems learn patterns from data without being explicitly programmed for every task.
* **Deep Learning (DL):** A specialized form of ML using multi-layered neural networks to solve complex problems like image and speech recognition.
* **The Synergy:** We use **Blockchain** for data integrity (truth) and **AI** for data intelligence (decisions).

## 🤖 AI Assisted Development
This project leveraged **Gemini (Google AI)** as a capability partner during Phase 1 to optimize the development lifecycle.

### How AI was utilized:
* **UI/UX Design:** Assisting in the creation of the responsive Glassmorphism dashboard layout and CSS styling.
* **Code Refactoring:** Optimizing React component structure and ensuring the Foundry project was properly integrated into a monorepo.
* **Troubleshooting:** Resolving Git submodule conflicts and terminal-based errors on Ubuntu.
* **Documentation:** Crafting professional technical documentation and mapping AI Foundations to blockchain logic.

> "The integration of AI tools allowed for rapid prototyping and higher code quality during the deployment of the 9 smart contracts."

## ⚙️ Setup Instructions
1. **Contracts:** Navigate to `/Contracts` and run `forge build`.
2. **Frontend:** Navigate to `/react-week1`, run `npm install`, then `npm run dev`.
