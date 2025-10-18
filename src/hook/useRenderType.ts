import { useState, useEffect } from "react";

interface RenderFlags {
  isSSR: boolean;
  isCSR: boolean;
}

function useRenderType(): RenderFlags {
  const [isCSR, setIsCSR] = useState(false);

  useEffect(() => {
    setIsCSR(true);
  }, []);

  return {
    isSSR: !isCSR,
    isCSR,
  };
}

export default useRenderType;
