// src/main.tsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";
import { ApolloProvider } from "@apollo/client/react";
import App from "./App.tsx";
import "./index.css";
import { AuthProvider } from "./context/AuthContext";
import graphqlClient from "./api/graphqlClient";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Router>
      <AuthProvider>
        <ApolloProvider client={graphqlClient}>
          <App />
        </ApolloProvider>
      </AuthProvider>
    </Router>
  </React.StrictMode>
);
