import React from "react";
import { ShimmerPostList } from "react-shimmer-effects";

import React from "react";
import { ShimmerPostList } from "react-shimmer-effects";

const Shimmer = () => {
  return (
    <div style={{ transform: "scale(0.8)", transformOrigin: "top left" }} className="ml-[20vw] mt-20">
      <ShimmerPostList
        postStyle="STYLE_FOUR"
        col={3}
        row={2}
        gap={20}
      />
    </div>
  );
};

export default Shimmer;

export default Shimmer;
