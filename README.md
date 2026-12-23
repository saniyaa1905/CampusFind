# CampusFind – College Lost and Found Platform
## 🚀 Live Demo

**[View CampusFind Live](https://campusfind-qguw.onrender.com)**

A college lost-and-found platform to report, browse, and recover belongings.

Lost on campus? Found your way back.

## 1. Project Description

CampusFind is a MERN stack-based college Lost and Found platform designed to help students report, search, and recover lost or misplaced belongings within their campus.

The platform provides a common space where students can report lost items, share details about found items, browse reported belongings, and contact the person who posted an item.

The main objective is to make the lost-and-found process easier, faster, and more organised within a college campus.

### Features

- Report Lost Items: Students can submit details of items they have lost.
- Report Found Items: Students can report items they have found on campus.
- Browse Items: View recently reported lost and found items.
- Search Functionality: Search for items using keywords.
- Filter Items: Filter listings by Lost and Found categories.
- Contact Reporter: Contact the person who reported an item.
- Update Item Status: Mark lost items as Recovered and found items as Returned.
- Database Storage: Store and retrieve item information using MongoDB.

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Building the user interface |
| Vite | Frontend development and build tool |
| CSS | Styling and responsive design |
| Axios | Frontend-backend API communication |
| Node.js | Backend runtime environment |
| Express.js | Building REST API endpoints |
| MongoDB | Storing application data |
| Mongoose | MongoDB object modelling |
| Git and GitHub | Version control and source code management |
| Lucide React | Interface icons |

### Application Architecture

CampusFind follows a client-server architecture using the MERN stack.

#### Frontend – React.js

- Displays the homepage and item listings.
- Provides forms to report lost and found items.
- Supports searching and filtering.
- Sends HTTP requests to the backend using Axios.

#### Backend – Node.js and Express.js

- Handles incoming API requests.
- Processes item creation and retrieval.
- Updates item statuses.
- Communicates with MongoDB through Mongoose.

#### Database – MongoDB

- Stores lost and found item information.
- Maintains item details and status.
- Supports retrieving and updating records.

### Application Data Flow

```text
Student
   |
   v
React Frontend
   |
Axios API
   |
   v
Express Backend
   |
Mongoose
   |
   v
MongoDB
   |
   v
Database Response
   |
   v
React Frontend
```

## 3. Installation and Execution Instructions

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB instance
- Git
- Visual Studio Code or another code editor

### Step 1: Clone the Repository

```bash
git clone https://github.com/saniyaa1905/CampusFind.git
```

```bash
cd CampusFind
```

### Step 2: Install Frontend Dependencies

```bash
cd client
npm install
```

### Step 3: Install Backend Dependencies

Open another terminal:

```bash
cd server
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file inside the server folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB connection string. Do not upload your `.env` file or database credentials to GitHub.

### Step 5: Start the Backend

Inside the server folder, run:

```bash
npm run dev
```

The backend runs on:

`http://localhost:5000`

### Step 6: Start the Frontend

Open another terminal:

```bash
cd client
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## 4. Screenshots and Demonstration

The following screenshots demonstrate the main application features:

1. Homepage: Displays the CampusFind introduction and navigation.
2. Recently Reported Items: Displays available Lost and Found listings.
3. Report Item Form: Allows students to submit lost or found item details.
4. Search and Filter: Helps users find relevant item listings.
5. Item Status Update: Demonstrates marking an item as Recovered or Returned.

Screenshots can be added to a folder named `screenshots` in the project repository.

Example folder structure:

```text
CampusFind/
├── client/
├── server/
├── screenshots/
│   ├── homepage.png
│   ├── item-listings.png
│   ├── report-form.png
│   ├── search-filter.png
│   └── item-status.png
├── .gitignore
└── README.md
```

## 5. Testing and Known Limitations

### Testing

The following are the main workflows to test manually:

| Test Case | Expected Result |
|---|---|
| Open the homepage | CampusFind homepage loads successfully |
| Report a Lost item | Item is saved in MongoDB |
| Report a Found item | Item is saved in MongoDB |
| View item listings | Stored items are displayed |
| Search for an item | Relevant items are displayed |
| Filter Lost and Found items | Listings are filtered by category |
| Mark Lost item as Recovered | Item status is updated |
| Mark Found item as Returned | Item status is updated |
| Refresh the application | Previously saved items remain available |

### Known Limitations

- User authentication and individual student accounts are not implemented.
- Image uploading for lost and found items is not currently available.
- Item ownership and claim verification are not implemented.
- Email and notification functionality is not implemented.
- The application currently uses a local development environment and has not been deployed.

These features can be considered for future development.

## 6. CodeZero Usage Experience

CodeZero can assist with code analysis, debugging, understanding project architecture, and suggesting improvements.

The following development activities can be documented after completing the corresponding CodeZero reviews and independently verifying the results.

### Activity 1: Project Architecture Analysis

Task: Analyse the overall MERN stack architecture and explain communication between the frontend, backend and database.

CodeZero Assistance: Record its actual explanation and architecture suggestions.

Independent Verification: Check the React components, Axios API calls, Express routes and MongoDB connection.

Final Outcome: Document the architecture findings and improvements verified during the review.

### Activity 2: Frontend Code Review

Task: Review React components, search functionality, item filters and reporting forms.

CodeZero Assistance: Record the actual code-quality suggestions or issues identified.

Independent Verification: Test the homepage, item cards, search and filters in the browser.

Final Outcome: Document the verified findings and any improvements made.

### Activity 3: Backend API Review

Task: Analyse Express routes, API endpoints, request handling and Mongoose models.

CodeZero Assistance: Record its actual findings about backend structure and API handling.

Independent Verification: Test item creation, item retrieval and status update operations.

Final Outcome: Document the API issues identified and the operations verified.

### Activity 4: MongoDB Integration Review

Task: Review the MongoDB connection and database operations.

CodeZero Assistance: Record its suggestions about database integration and data handling.

Independent Verification: Check MongoDB Atlas and confirm that reported items are stored and updated correctly.

Final Outcome: Document the database integration findings and persistence checks.

### Activity 5: Testing and Error Handling Review

Task: Generate manual test cases and review form validation, API error handling and possible security concerns.

CodeZero Assistance: Record its actual test suggestions and identified concerns.

Independent Verification: Execute relevant test cases and compare the results with expected application behaviour.

Final Outcome: Document the test results, verified issues and suggested future improvements.

Note: Complete these activities using CodeZero and replace the descriptions with its actual responses and your own verification results before submission.

## 7. Future Enhancements

- Student registration and login.
- Image uploads for reported items.
- Item claim and ownership verification.
- Email notifications.
- Deployment to a cloud platform.

## 8. Author

Saniya Pathan

BE Computer Engineering

GitHub: https://github.com/saniyaa1905

---

CampusFind – Making lost things easier to find.


