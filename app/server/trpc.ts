import { initTRPC } from "@trpc/server";
import { z } from "zod";
import { db } from "../lib/db";
import { usuarios } from "../lib/schema";

const t = initTRPC.create();

export const appRouter = t.router({
  listarUsuarios: t.procedure.query(async () => {
    const resultado = await db.select().from(usuarios);
    return resultado;
  }),
  criarUsuario: t.procedure
    .input(z.object({ nome: z.string() }))
    .mutation(async ({ input }) => {
      const resultado = await db.insert(usuarios).values({
        nome: input.nome,
      }).returning();
      return resultado[0];
    }),
});

export type AppRouter = typeof appRouter;
