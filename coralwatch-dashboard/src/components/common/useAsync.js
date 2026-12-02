import { useCallback, useEffect, useState } from 'react';
export default function useAsync(fn) {
  const [s, set] = useState({ loading: true, error: null, data: null });
  const run = useCallback(() => {
    set({ loading: true, error: null, data: null });
    fn().then((data) => set({ loading: false, error: null, data })).catch(() => set({ loading: false, error: 'Could not load data.', data: null }));
  }, [fn]);
  useEffect(run, [run]);
  return { ...s, retry: run };
}
