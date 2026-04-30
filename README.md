# Jio World Drive - Interactive Sales Deck

A premium, cinematic, browser-based interactive sales deck for Jio World Drive (Mumbai). Designed to act as a self-contained web application that a salesperson can screen-share on a live call or send as a standalone link for prospects to explore.

## Tech Stack
- **Frontend**: Vanilla HTML, CSS, JavaScript (No heavy frameworks to ensure maximum performance and minimal bloat)
- **Tooling**: Vite for fast local development and optimized production builds.
- **Styling**: Vanilla CSS with CSS Variables for theming, CSS Grid/Flexbox for layout, and advanced CSS transitions/animations for a cinematic feel.

## Setup Instructions
1. Clone the repository: `git clone <your-repo-url>`
2. Navigate to the directory: `cd jio-world-drive-deck`
3. Install dependencies: `npm install`
4. Start the development server: `npm run dev`
5. Build for production: `npm run build`

## Design Decisions
- **Premium UX/UI**: Inspired by luxury brand websites (Apple, Tesla, Hermès), the interface features minimal chrome, significant whitespace, and a focus on high-impact visuals.
- **Cinematic Entry**: A loading sequence and entry console that sets a high-end, exclusive tone before revealing the content.
- **Non-Linear Navigation**: A persistent side console interface allows users (or presenters) to jump seamlessly between sections (Vision, Retail, Dining, etc.) without forcing a linear slide flow.
- **Interactive Elements**: Micro-interactions like the parallax hover effect on grid tiles encourage engagement and create a dynamic, alive feel.
- **Performance**: Vanilla JS and CSS were chosen over heavy libraries to guarantee a 90+ Lighthouse score, ensuring smooth animations and fast loading.

## AI Tools Used
- **Antigravity (Google DeepMind)**: Assisted in scaffolding the project architecture, generating the HTML structure, crafting the CSS styling (including layout and animations), and implementing the vanilla JavaScript logic for navigation and interactivity.
- **Asset Generation**: Used generative AI to create placeholder luxury visuals/concept imagery to complement the high-end narrative where official assets might be lacking.
