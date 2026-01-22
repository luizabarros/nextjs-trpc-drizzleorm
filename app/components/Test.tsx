"use client";

import { trpc } from "../utils/trpc";
import { useState } from "react";

export default function Test() {
  const [nome, setNome] = useState("");
  const usuarios = trpc.listarUsuarios.useQuery();
  const criarUsuario = trpc.criarUsuario.useMutation({
    onSuccess: () => usuarios.refetch(),
  });

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-4 text-gray-800">Usuários</h1>

      <ul className="mb-6 space-y-2">
        {usuarios.data?.map(usuario => (
          <li
            key={usuario.id}
            className="p-2 bg-gray-100 rounded hover:bg-gray-200 transition text-gray-800"
          >
            {usuario.nome}
          </li>
        ))}
      </ul>

      <div className="flex gap-2">
        <input
          type="text"
          value={nome}
          onChange={e => setNome(e.target.value)}
          placeholder="Digite um nome"
          className="flex-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-800"
        />
        <button
          onClick={() => criarUsuario.mutate({ nome })}
          className="px-4 py-2 bg-blue-500 text-white font-semibold rounded hover:bg-blue-600 transition"
        >
          Criar
        </button>
      </div>
    </div>
  );
}
