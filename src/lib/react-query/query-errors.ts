/* eslint-disable @typescript-eslint/no-explicit-any */

export function is401(err: unknown) {
  const any = err as any;
  return (
    any?.status === 401 ||
    any?.response?.status === 401 ||
    any?.cause?.status === 401
  );
}
export function isNetworkDown(err: unknown) {
  const any = err as any;
  return (
    !any?.response &&
    (any?.code === "ERR_NETWORK" || any?.message?.includes("Network Error"))
  );
}
