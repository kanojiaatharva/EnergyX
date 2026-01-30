# Energy-X Analyzer

Energy-X Analyzer is a comprehensive dashboard for monitoring and managing energy consumption across various building types. Built with React, Vite, and TypeScript, it provides real-time insights into energy usage, costs, and efficiency.

## Features

- **Interactive Dashboard**: Visualizes key metrics like total consumption, costs, and efficiency scores.
- **Data Management**: CRUD operations for energy records, allowing users to add, edit, and delete consumption data.
- **Analytics**: Detailed charts and graphs for analyzing energy trends over time.
- **Authentication**: Simple mock authentication system to manage user sessions.
- **Responsive Design**: Fully responsive layout optimized for desktop and mobile devices.
- **Modern UI**: Sleek and modern user interface designed with Tailwind CSS.

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Charts**: Recharts
- **AI Integration**: @google/genai

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    cd energy-x-analyzer
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Start the development server:
    ```bash
    npm run dev
    ```

4.  Open your browser and navigate to `http://localhost:5173`.

## Usage

1.  **Login**: Enter any username to access the dashboard (no password required for mock auth).
2.  **Dashboard**: View summary statistics and alerts.
3.  **Data Management**: Navigate to the "Data Management" tab to manage energy consumption data.
4.  **Analytics**: Explore visual representations of energy usage.

## Project Structure

- `components/`: Reusable UI components.
- `pages/`: Main application pages (Dashboard, Login, Records).
- `services/`: Mock API services for data handling.
- `types.ts`: TypeScript interfaces and types.
- `constants.ts`: Application constants and configuration.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.
