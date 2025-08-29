# LOGIN (React + Node.js )

A simple Register, Login and Delete, that has a login with token with refresh, authorization, file handling , multiple dabases with dbMongo. 

## ✨ Features

- ⚛️ React frontend with modern tooling (Vite or CRA)
- 🔧 Node.js + Express backend


## 📁 Project Structure

.
├── client/                     # React frontend (Vite)
│   ├── public/                 # Public assets (ano.svg, cake.png, vite.svg)
│   ├── src/                    # React source code
│   │   ├── assets/             # Static assets (react.svg)
│   │   ├── App.css             # App styles
│   │   ├── App.jsx             # Main App component
│   │   ├── auth.js             # Auth logic
│   │   ├── index.css           # Global styles
│   │   ├── Login.jsx           # Login component
│   │   ├── main.jsx            # React entry point
│   │   ├── pagemain.jsx        # Main page component
│   │   ├── ProtectedRoute.jsx  # Protected route logic
│   │   └── ...                 # Other components and styles
│   ├── index.html              # HTML template
│   ├── vite.config.js          # Vite configuration
│   ├── eslint.config.js        # ESLint configuration
│   ├── package.json            # Frontend dependencies and scripts
│   └── [README.md](http://_vscodecontentref_/2)               # Frontend README
│
├── server/                     # Node.js backend (Express)
│   ├── index.js                # Express server entry point
│   ├── Product.js              # Product model or logic
│   ├── User.js                 # User model or logic
│   ├── tests/                  # Backend/frontend tests
│   │   ├── login.test.jsx      # Login tests
│   │   └── pagemain.test.jsx   # Main page tests
│   ├── babel.config.js         # Babel configuration
│   ├── jest.config.js          # Jest configuration
│   ├── package.json            # Backend dependencies and scripts
│   └── node_modules/           # Backend dependencies
│
├── [README.md](http://_vscodecontentref_/3)                   # Project documentation (this file)
