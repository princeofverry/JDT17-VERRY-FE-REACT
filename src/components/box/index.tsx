import React from "react";

const Box = ({
  title,
  description,
  className,
}: {
  title: string;
  description?: string;
  className?: string;
}) => {
  return (
    <>
      <div className={`w-32 h-32 text-white rounded-lg ${className}`}>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </>
  );
};

export default Box;
