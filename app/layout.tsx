import "./globals.css";
import { ReactNode } from "react";
import { TRPCProviderClient } from "./providers/TRPCProviderClient";

export const metadata = {
  title: "Meu Projeto",
  description: "Exemplo App Router + TRPC",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <TRPCProviderClient>{children}</TRPCProviderClient>
      </body>
    </html>
  );
}
