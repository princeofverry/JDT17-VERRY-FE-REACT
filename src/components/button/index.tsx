import React from "react";

const Button = ({
  content,
  onClick,
}: {
  content: string;
  onClick: () => void;
}) => {
  return (
    <button
      className="text-white bg-blue-400 p-2 rounded-2xl"
      onClick={onClick}
    >
      {content}
    </button>
  );
};

export default Button;
