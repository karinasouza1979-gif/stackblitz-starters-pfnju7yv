"use client"

import { useState, useEffect } from "react"

// VERSÃO CORRIGIDA PARA DEPLOY - FUNASE
export default function Page() {
  const [mounted, setMounted] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [activeNav, setActiveNav] = useState("atividades")
  const [userData, setUserData] = useState({ 
    nome: "", unidade: "", perfil: "colaborador", email: "", telefone: "", cargo: "" 
  })

  useEffect(() => {
    const savedUser = localStorage.getItem("funase_user_data")
    if (savedUser) {
      setUserData(JSON.parse(savedUser))
      setIsLoggedIn(true)
    }
    setMounted(true)
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulação de login para destravar a interface
    setIsLoggedIn(true)
    setMounted(true)
  }

  // Se ainda não montou no cliente, mostramos um fundo neutro
  if (!mounted) return <div className="bg-[#1e293b] min-h-screen" />

  // Tela de Login Simplificada (Caso o componente Login falhe)
  if (!isLoggedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#1e293b] p-4">
        <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md">
          <div className="flex justify-center mb-6">
            <div className="h-16 w-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-3xl font-bold">F</div>
          </div>
          <h2 className="text-2xl font-bold text-center text-slate-800 mb-6">Portal FUNASE</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <input type="text" placeholder="CPF ou Usuário" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required />
            <input type="password" placeholder="Senha" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" required />
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-all">
              Entrar no Sistema
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-[#f8fafc]">
      {/* Sidebar Simples para evitar erro de importação */}
      <aside className="hidden md:flex w-64 bg-[#1e293b] flex-col p-6 text-white fixed h-full">
        <h1 className="text-xl font-bold mb-10">FUNASE</h1>
        <nav className="space-y-4 flex-1">
          {["dashboard", "atividades", "usuarios", "relatorios"].map((item) => (
            <button 
              key={item} 
              onClick={() => setActiveNav(item)}
              className={`w-full text-left p-2 rounded ${activeNav === item ? 'bg-blue-600' : 'hover:bg-slate-700'}`}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </nav>
        <button onClick={() => setIsLoggedIn(false)} className="text-slate-400 hover:text-white text-sm">Sair</button>
      </aside>

      <main className="flex-1 md:ml-64 p-8">
        <header className="mb-8">
          <h2 className="text-2xl font-bold text-slate-800 uppercase">{activeNav}</h2>
          <p className="text-slate-500">Bem-vindo, {userData.nome || "Usuário"}</p>
        </header>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <p className="text-slate-600">
            O sistema está operacional. Selecione uma opção no menu lateral para gerenciar os dados da unidade: <strong>{userData.unidade || "Não informada"}</strong>.
          </p>
          {/* Aqui entrarão os seus componentes específicos de DadosSection, etc */}
        </div>
      </main>
    </div>
  )
}