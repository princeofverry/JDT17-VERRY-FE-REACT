import { useEffect, useState } from "react";
import "./App.css";
import Button from "./components/button";
import Box from "./components/box";
import { useNavigate } from "react-router";

function App() {
  const [count, setCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    console.log("Component mounted or updated");
    return () => {
      console.log("Component will unmount or update");
    };
  }, [count]); // Hanya jalankan efek ini ketika count berubah

  const addingCount = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const boxContent = [
    { title: "Box 1", description: "This is box 1" },
    { title: "Box 2", description: "This is box 2" },
    { title: "Box 3", description: "This is box 3" },
  ];

  return (
    <>
      <div>
        <div>
          <h1>Count: {count}</h1>
        </div>
        <Button onClick={addingCount} content="click me" />
        <h1>Experience</h1>
        <div className="flex flex-row gap-4 my-12">
          {boxContent.map((content, index) => (
            <Box
              key={index}
              className={index % 2 === 0 ? "bg-blue-400" : "bg-red-400"}
              title={content.title}
              description={content.description}
            />
          ))}
        </div>
        <button
          className="text-white bg-green-400 p-2 rounded-2xl"
          onClick={() => navigate("/cv")}
        >
          Go to CV Page
        </button>
      </div>
    </>
  );
}

export default App;
