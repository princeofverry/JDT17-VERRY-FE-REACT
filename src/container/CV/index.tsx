import React from "react";
import { useNavigate } from "react-router";

const CVPage = () => {
  const navigate = useNavigate();
  return (
    <div>
      <div>
        <button onClick={() => navigate("/")}>Go to Home</button>
      </div>
      <div>
        <h1>This is CV Page</h1>
      </div>
    </div>
  );
};

export default CVPage;
