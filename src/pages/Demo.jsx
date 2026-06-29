import React from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Demo = () => {
  const { store } = useGlobalReducer();

  return (
    <div className="container py-5">
      <div className="bg-white p-5 rounded shadow-sm border border-light">
        <h2 className="mb-4 fw-bold text-dark">Global Context State (Store)</h2>
        <pre className="bg-dark text-light p-4 rounded mb-4" style={{ fontSize: "0.9rem", overflowX: "auto" }}>
          {JSON.stringify(store, null, 2)}
        </pre>
        <Link to="/" className="btn btn-primary px-4 py-2 border-0">
          Back home
        </Link>
      </div>
    </div>
  );
};
