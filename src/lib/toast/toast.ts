import toast, { DefaultToastOptions } from "react-hot-toast";

export function toastPromise<T>(
  promise: Promise<T> | (() => Promise<T>),
  messages: {
    loading: string;
    success: string | ((data: T) => string);
    error: string | ((err: unknown) => string);
  },
  options?: DefaultToastOptions,
) {
  return toast.promise(
    promise,
    {
      loading: messages.loading,
      success: (data) =>
        typeof messages.success === "function"
          ? messages.success(data)
          : messages.success,
      error: (err) =>
        typeof messages.error === "function"
          ? messages.error(err)
          : messages.error,
    },
    options,
  );
}
