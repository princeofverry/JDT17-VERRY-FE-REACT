import { createBrowserRouter } from "react-router";
import App from "./App";
import CVPage from "./container/CV";
import Todo from "./container/ToDo";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/cv",
    element: <CVPage />,
  },
  {
    path: "/todo",
    element: <Todo />,
  },
]);
