import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (err) => {
      console.log(err);
    },
  }),
  mutationCache: new MutationCache({
    onError: (err) => {
      console.error("⚠️ Mutation Error:", err);
    },
  }),
  defaultOptions: {
    queries: {
      retry: 2, // retry 2x
      staleTime: 1000 * 60 * 2, // data considered fresh for 2 minutes
      gcTime: 1000 * 60 * 10, // garbage-collect after 10 minutes
      refetchOnWindowFocus: false, // disable annoying refetch
      refetchOnReconnect: true, // refetch after internet reconnect
    },
    mutations: {
      retry: 1,
    },
  },
});
