import { appRouter } from "@/app/server/trpc";
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";

export const GET = async (req: Request) => {
  return fetchRequestHandler({
    endpoint: '/api/trpc',
    req,
    router: appRouter,
    createContext: () => ({}),
  });
};

export const POST = GET;
