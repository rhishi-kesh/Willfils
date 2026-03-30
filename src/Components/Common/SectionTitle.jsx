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

    const widthMap = {
      "50%": "lg:w-1/2",
      "75%": "lg:w-3/4",
      "100%": "lg:w-full",
    };

    const desktopWidthClass = widthMap[width] || "lg:w-1/2";

  return (
    <div className={`mx-auto ${alignClass} my-6`}>
      <h4 className="font-bold">{title}</h4>
      <p
        className={`my-2 md:my-4 font-medium mx-auto w-full ${desktopWidthClass}`}
      >
        {description}
      </p>
    </div>
  );
};

export default SectionTitle;