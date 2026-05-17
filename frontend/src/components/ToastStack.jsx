import useToast from '../hooks/useToast.js';

const ToastStack = () => {
  const { toasts } = useToast();
  return (
    <div className="fixed right-4 top-4 z-50 flex flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`px-4 py-3 rounded-xl shadow-lg text-sm text-white ${
            toast.type === 'error' ? 'bg-rose-500' : toast.type === 'success' ? 'bg-emerald-600' : 'bg-ink'
          }`}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
};

export default ToastStack;
