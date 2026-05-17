import React, { createContext, useCallback, useMemo, useState } from 'react';

export const ToastContext = createContext(null);

let toastId = 0;

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const push = useCallback((type, message) => {
    toastId += 1;
    const id = toastId;
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3500);
  }, []);

  const value = useMemo(() => ({ push, toasts }), [push, toasts]);

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
};
