import { type Dispatch, type SetStateAction, useEffect, useState } from 'react';

export const useStoredState = <
  S extends string | number | boolean | null | object | [],
>(
  key: string,
  defaultValue: S,
): [S, Dispatch<SetStateAction<S>>] => {
  const [value, setValue] = useState<S>(() => {
    const initialValue = localStorage.getItem(key);
    return initialValue !== null ? JSON.parse(initialValue) : defaultValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [value, key]);

  return [value, setValue];
};
