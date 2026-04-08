// export const userQueries = {
//   me: () =>
//     queryOptions({
//       queryKey: userKeys.me(),
//       queryFn: () => userApi.me(),
//       staleTime: 60_000,
//     }),

//   detail: (id: string | number) =>
//     queryOptions({
//       queryKey: userKeys.detail(id),
//       queryFn: () => userApi.getById(id),
//     }),

//   list: (filters?: { search?: string }) =>
//     queryOptions({
//       queryKey: userKeys.list(filters),
//       queryFn: () => userApi.list(filters),
//       placeholderData: (previousData) => previousData,
//     }),
// };
