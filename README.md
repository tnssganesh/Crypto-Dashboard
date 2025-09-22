Crypto Dashboard
This is a small, production-like crypto dashboard that fetches and displays live market data using the CoinGecko API. The application demonstrates skills in front-end development, API data handling, and clean coding practices.

🚀 Getting Started
Follow these steps to set up and run the project locally.

Prerequisites
Node.js (LTS version recommended)

A CoinGecko API key (optional for some endpoints, but recommended) 

Installation
Clone the repository:

Bash

git clone [your-repo-url]
cd [your-repo-name]
Install dependencies:

Bash

npm install
# or
yarn install
Create a .env file in the root directory based on the provided .env.example:

REACT_APP_COINGECKO_API_KEY=YOUR_API_KEY_HERE
Note: Do not commit your .env file to Git. Your API key should be managed with environment variables for security.


Run the development server:

Bash

npm start
# or
yarn start
The application will be available at http://localhost:3000.

📋 Functional Requirements
The application fulfills two main functional requirements as outlined in the assignment:

1. All Coins View
This section displays a paginated table of cryptocurrencies by market capitalization.



Columns: Rank, Name, Symbol, Current Price, 24h Price Change, Market Cap, 24h Volume, and a 7-day sparkline chart.

Features:


Pagination: A "Load More" button is implemented for efficient data fetching.


Search: A client-side search function filters coins by name or symbol.


Sorting: The table can be sorted by various metrics by clicking on the column headers.


Detail View: Clicking a row shows a basic detail view of the selected coin.

2. Highlights Section
This section provides a quick overview of key market trends. It includes:

Trending Coins

Top Gainers (24h)

Top Losers (24h)

New Coins

Most Viewed

Each highlight is displayed as a concise, readable summary tile.

🛠️ Tech Stack and Architecture
Framework: React.js

Styling: Pure CSS (or a library like Tailwind CSS if you choose)


Data Fetching: The axios library is used to make API calls to the CoinGecko API.

Architecture: The application follows a component-based architecture with a clear separation of concerns. Data fetching logic is encapsulated in custom React Hooks to keep UI components clean and reusable.

🎨 Design Patterns and Rationale
Custom Hooks: The useCryptoData custom hook abstracts the data fetching logic, including loading and error states. This avoids duplicating code and makes components more readable.



Adapter/Domain Model Pattern: API responses are mapped to a consistent format before being used by the UI, decoupling the components from the exact shape of the API payload.



UI Composition: The application is built from small, composable units (<CoinRow>, <HighlightList>) that are combined to form larger components (<AllCoinsView>, <HighlightsSection>). This makes the codebase modular and easy to maintain.

🚧 Assumptions, Limitations, and Future Improvements
Assumptions:

A stable internet connection is assumed for fetching data.

Limitations:

The "Incoming Token Unlocks" highlight uses mock data as there is no publicly available endpoint for this from CoinGecko.

The application does not use server-side sorting or filtering. All sorting and searching are done client-side, which may be inefficient for very large datasets.

Future Improvements:

Performance: Implement server-side pagination, sorting, and filtering for better performance with a larger number of coins.


Real-Time Data: Integrate WebSockets to provide real-time price updates without needing to refresh.


User Experience: Add more advanced UX features like skeleton loaders , debouncing for search input , and more detailed error messages.




Scalability: Implement a more robust state management solution (e.g., Redux, Zustand) for a larger application.