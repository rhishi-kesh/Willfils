import React from "react";

const SectionTitle = ({
  title = "Title",
  description = "Description",
  width = "50%",
  align = "center",
}) => {
  const alignClass =
    align === "left" ? "text-left" :
    align === "right" ? "text-right" :
    "text-center";

  return (
    <div className={`mx-auto ${alignClass} my-6`}>
      <h4 className="font-bold">{title}</h4>
      <p
        style={{ maxWidth: width }}
        className="my-2 md:my-4 font-medium mx-auto w-full"
      >
        {description}
      </p>
    </div>
  );
};

export default SectionTitle;