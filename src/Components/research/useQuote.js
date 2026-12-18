import { useEffect, useState } from "react";
import { getQuote } from "../../lib/market";

/** Live quote for US listings, refreshed every minute while the tab is open. */
export default function useQuote(dataSymbol) {
  const [quote, setQuote] = useState(null);
  useEffect(() => {
    let live = true;
    setQuote(null);
    getQuote(dataSymbol).then((q) => live && setQuote(q));
    const id = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      getQuote(dataSymbol, { fresh: true }).then((q) => live && !q.error && setQuote(q));
    }, 60000);
    return () => {
      live = false;
      clearInterval(id);
    };
  }, [dataSymbol]);
  return quote;
}
