<img width="1917" height="845" alt="image" src="https://github.com/user-attachments/assets/a93f07be-fd35-4d7e-8812-8501b44c1211" />
<img width="1912" height="930" alt="image" src="https://github.com/user-attachments/assets/e3de247a-c198-498a-8144-949483dfce5b" />
<img width="1918" height="832" alt="image" src="https://github.com/user-attachments/assets/d3f7ec08-00de-4b22-bbfb-aa94ceec1252" />
<img width="1917" height="845" alt="image" src="https://github.com/user-attachments/assets/b4dbd8e5-3261-4bb7-a8d5-57ebb5a45723" />
<img width="1918" height="833" alt="image" src="https://github.com/user-attachments/assets/47f11bbf-a95c-4a4d-927d-65c474c242cd" />
🛡️ Authenticage: AI-Powered Collaborative Intelligence & Document Authenticity
Verify. Authenticate. Trust.
Authenticage is an advanced AI-powered platform designed to track collaborative work, detect AI usage, and secure document ownership on the Polygon blockchain. Unlike traditional version control, Authenticage focuses on quality over quantity, analyzing the actual impact of each collaborator's contribution and generating immutable ownership certificates to prevent disputes.
🌟 Key Features
🤖 AI Authorship Analysis: Analyzes linguistic patterns, formatting, and metadata to detect forgery or AI-generated content.
Collaborative Intelligence: Tracks who made what changes across platforms (GitHub, Figma, Google Docs, MS PowerPoint).
⚖️ Quality over Quantity: Scores contributions based on the quality and impact of edits, not just the number of commits.
AI Usage Detection: Calculates the exact percentage of AI vs. Human effort in every project.
⛓️ Blockchain Verification: Anchors document hashes and ownership certificates to the Polygon Network for tamper-proof proof of existence.
📜 Smart Certificates: Generates beautiful, verifiable ownership certificates for every contributor.
🌗 Modern UI/UX: Features a sleek Glassmorphism design with fully functional Dark/Light mode toggling.
️ Tech Stack
Frontend
Core: HTML5, CSS3, JavaScript (ES6+)
Framework: React.js (with React Router & Framer Motion for animations)
Styling: Tailwind CSS, Custom CSS Variables for Theming
Data Visualization: Chart.js, Recharts
Icons: Lucide React
Backend & API (Ready for Integration)
API Architecture: RESTful API structure (Axios/Fetch)
Authentication: JWT (JSON Web Tokens) ready
Blockchain: Polygon (Matic) Network integration planned
📁 Project Structure
The repository contains two versions of the frontend to showcase different approaches:
text
12345678910111213141516171819202122
🚀 Getting Started
Option 1: Running the Static Version (Fastest)
Navigate to the Frontend folder.
Open index.html in your browser, or use the VS Code Live Server extension for the best experience.
Note: The UI uses mock data fallbacks, so it works perfectly without a backend.
Option 2: Running the React Version (Recommended for UI/UX)
Open your terminal and navigate to the frontend2 folder:
bash
1
Install the required dependencies:
bash
1
Start the development server:
bash
1
Open http://localhost:3000 to view the app.
🔌 API Integration Guide
The frontend is fully prepared to connect to a backend. To connect your own backend:
Open Frontend/api.js or frontend2/src/utils/api.js.
Change the API_BASE_URL variable to your backend's URL:
javascript
1
Ensure your backend returns JSON responses matching the structures defined in the frontend mock data (e.g., stats, projects, contributors).
️ Future Roadmap
Browser Extensions: Chrome extensions for real-time tracking in Google Docs and Figma.
Smart Contracts: Deploy Solidity contracts on Polygon for automated certificate minting.
Advanced AI Models: Integrate LLMs for deeper semantic analysis of document changes.
Team Workspaces: Allow organizations to manage multiple projects and billing.
🤝 Contributing
Contributions are what make the open-source community such an amazing place to learn, inspire, and create. Any contributions you make are greatly appreciated.
Fork the Project
Create your Feature Branch (git checkout -b feature/AmazingFeature)
Commit your Changes (git commit -m 'Add some AmazingFeature')
Push to the Branch (git push origin feature/AmazingFeature)
Open a Pull Request
License
Distributed under the MIT License. See LICENSE for more information.
