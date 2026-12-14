import { useEffect, useState } from "react";

export function useFetch(fetchFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError(null);

    fetchFn()
      .then((res) => !ignore && setData(res))
      .catch((err) => !ignore && setError(err.message))
      .finally(() => !ignore && setLoading(false));

    // Cleanup: component hatyo ya id change bhayo bhane purano response ignore garne
    return () => {
      ignore = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, loading, error };
}