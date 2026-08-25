"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/lib/useTheme";

export default function RegisterPage() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => { setMounted(true); }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setError(data.error ?? "Erro ao criar conta.");
      return;
    }

    router.push("/login");
  }

  const inputClass = "rounded-lg border border-border-default bg-background px-3 py-2.5 text-foreground placeholder:text-foreground-secondary/70 outline-none transition-colors focus:border-accent-interactive focus:ring-2 focus:ring-accent-interactive/20";

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-background">
      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Alternar tema"
        className="absolute right-6 top-6 flex h-9 w-9 items-center justify-center rounded-full border border-border-default bg-surface text-foreground-secondary transition-colors hover:text-foreground"
      >
        {mounted ? (theme === "dark" ? <Sun size={16} /> : <Moon size={16} />) : <span className="block h-4 w-4" />}
      </button>

      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-sm flex-col gap-4 rounded-2xl border border-border-default bg-surface p-8 shadow-xl shadow-black/5"
      >
        <div>
          <h1 className="text-2xl font-bold text-foreground">Criar conta</h1>
          <p className="mt-1 text-sm text-foreground-secondary">Preencha os dados abaixo para começar.</p>
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nome" className={inputClass} />
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className={inputClass} />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Senha" className={inputClass} />

        <p className="text-xs text-foreground-secondary">
          Mínimo 8 caracteres, com letra maiúscula, minúscula, número e símbolo.
        </p>

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-accent-interactive px-3 py-2.5 text-white hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {loading ? "Criando..." : "Criar conta"}
        </button>

        <p className="text-center text-sm text-foreground-secondary">
          Já tem conta?{" "}
          <a href="/login" className="text-accent-interactive hover:underline">
            Entrar
          </a>
        </p>
      </form>
    </div>
  );
}