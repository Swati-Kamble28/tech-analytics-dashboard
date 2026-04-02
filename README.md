Tech Analytics Dashboard

An executive-style analytics dashboard built with React to monitor business KPIs, system health, and team performance.
This project simulates internal reporting tools used by engineering, product, and finance teams to support data-driven decision-making.

Overview

The Tech Analytics Dashboard provides a centralized interface for tracking key operational and financial metrics across multiple teams. It transforms structured data into interactive visual insights, enabling efficient monitoring and analysis.

The project demonstrates frontend engineering, data visualization, and product-oriented UI design aligned with real-world analytics platforms.

Features
KPI cards for revenue, system metrics, and operational indicators
Interactive charts (line and pie) for performance monitoring
Search and filtering for team-level insights
Dynamic table for team performance and issue tracking
Activity feed for system updates and reporting events
Light and dark mode support
Responsive and structured UI design
Tech Stack
Frontend: React, JavaScript
UI Framework: Material UI (MUI)
Data Visualization: Recharts
State Management: React Hooks
Data Source: Mock JSON (simulating API responses)
Project Structure
src/
 ├── components/
 │   ├── Sidebar.jsx
 │   ├── Topbar.jsx
 │   ├── SummaryCard.jsx
 │   ├── RevenueChart.jsx
 │   ├── SystemsPieChart.jsx
 │   ├── TeamTable.jsx
 │   └── ActivityFeed.jsx
 │
 ├── data/
 │   └── mockData.js
 │
 ├── App.jsx
 ├── main.jsx
 └── styles.css
Installation and Setup

Clone the repository:

git clone https://github.com/Swati-Kamble28/tech-analytics-dashboard.git
cd tech-analytics-dashboard

Install dependencies:

npm install

Run the development server:

npm run dev

Open in your browser:

http://localhost:5173


Use Case

This dashboard simulates internal tools used in organizations to:

Monitor system performance and uptime
Track business KPIs such as revenue and operational efficiency
Identify issues and inconsistencies in data
Provide visibility across engineering and product teams
Future Improvements
Integration with real backend APIs (Node.js or FastAPI)
Authentication and role-based access control
Real-time updates using WebSockets
Export functionality (CSV or PDF reports)
Advanced filtering and drill-down analytics

Author
Swati Kamble


LinkedIn: https://linkedin.com/in/swati-kamble
GitHub: https://github.com/Swati-Kamble28


This project reflects the design and development of internal analytics systems used in modern technology organizations, combining frontend engineering with data-driven product thinking.
