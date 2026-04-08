import "@tanstack/react-query";

export type LoaderBehavior = "global" | "local" | "none";

declare module "@tanstack/react-query" {
  interface Register {
    queryMeta: {
      loaderBehavior?: LoaderBehavior;
    };
    mutationMeta: {
      loaderBehavior?: LoaderBehavior;
    };
  }
}
