import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Naya page ma jada mathi scroll garne (natra purano page ko scroll position mai rahanchha)
export default function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}