'use client'

import { useState, useEffect, useRef } from 'react'
import { Sparkles, Send, MessageSquare, Loader2, User, Bot, RefreshCw } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

export function AIModule() {
  const [motivation, setMotivation] = useState('')
  const [gettingMotivation, setGettingMotivation] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [sendingChat, setSendingChat] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  const fetchMotivation = async () => {
    setGettingMotivation(true)
    try {
      const res = await fetch('/api/ai/motivation', { method: 'POST' })
      const data = await res.json()
      setMotivation(data.message)
    } catch (error) {
      console.error('Error fetching motivation:', error)
    } finally {
      setGettingMotivation(false)
    }
  }

  const fetchChatHistory = async () => {
    try {
      const res = await fetch('/api/ai/chat')
      const data = await res.json()
      setMessages(data)
    } catch (error) {
      console.error('Error fetching chat history:', error)
    }
  }

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || sendingChat) return

    const userMessage = { id: Date.now().toString(), role: 'user' as const, content: input }
    setMessages([...messages, userMessage])
    setInput('')
    setSendingChat(true)

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input, history: messages }),
      })
      const data = await res.json()
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'assistant', content: data.text }])
    } catch (error) {
      console.error('Error sending chat:', error)
    } finally {
      setSendingChat(false)
    }
  }

  useEffect(() => {
    if (chatOpen) {
      fetchChatHistory()
    }
  }, [chatOpen])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <>
      <div className="space-y-6">
        <div className="glass-card p-8 rounded-3xl relative overflow-hidden group">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <Sparkles className="w-7 h-7 text-brand-primary animate-pulse" />
              AI Nudge
            </h2>
            <button
              onClick={fetchMotivation}
              disabled={gettingMotivation}
              className="p-3 bg-slate-800/50 hover:bg-slate-800 rounded-2xl transition-all active:scale-95 disabled:opacity-50"
              title="Get Fresh Motivation"
            >
              <RefreshCw className={cn("w-5 h-5 text-emerald-400", gettingMotivation && "animate-spin")} />
            </button>
          </div>

          <div className={cn(
            "p-6 rounded-2xl transition-all duration-500",
            motivation ? "bg-emerald-500/10 border border-emerald-500/20" : "bg-slate-900/40 border border-dashed border-slate-700/50"
          )}>
            {gettingMotivation && !motivation ? (
              <div className="flex flex-col items-center justify-center gap-4 py-8">
                <Loader2 className="w-10 h-10 text-emerald-500 animate-spin" />
                <p className="text-slate-400 font-medium italic animate-pulse">Analyzing your progress...</p>
              </div>
            ) : motivation ? (
              <p className="text-lg leading-relaxed font-medium text-emerald-50 italic">
                "{motivation}"
              </p>
            ) : (
              <div className="text-center py-8">
                <p className="text-slate-400 mb-6 font-medium italic">Ready for some personalized advice?</p>
                <button
                  onClick={fetchMotivation}
                  className="gradient-bg text-black px-8 py-3 rounded-xl font-bold hover:scale-105 transition-transform shadow-lg shadow-emerald-500/20"
                >
                  Get AI Motivation
                </button>
              </div>
            )}
          </div>
          
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -z-1" />
        </div>
      </div>

      {/* Floating Chat Widget */}
      <div className="fixed bottom-8 right-8 z-50">
        {!chatOpen ? (
          <button
            onClick={() => setChatOpen(true)}
            className="w-16 h-16 bg-slate-900 border border-emerald-500/30 rounded-2xl flex items-center justify-center shadow-2xl hover:scale-110 hover:border-emerald-400 active:scale-95 transition-all group"
          >
            <MessageSquare className="w-8 h-8 text-emerald-500 group-hover:rotate-12 transition-transform" />
            <span className="absolute -top-2 -left-2 bg-emerald-500 text-black text-[10px] font-black px-2 py-1 rounded-full animate-bounce">AI</span>
          </button>
        ) : (
          <div className="solid-card w-[400px] h-[600px] max-w-[90vw] max-h-[80vh] rounded-3xl flex flex-col animate-in slide-in-from-bottom-5 fade-in duration-300 overflow-hidden">
            <div className="p-6 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
                  <Bot className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-100">Coach AI</h3>
                  <p className="text-[10px] text-emerald-400 flex items-center gap-1 uppercase font-black">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                    Online
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setChatOpen(false)}
                className="p-2 hover:bg-slate-800 rounded-xl transition-colors text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-950">
              {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-4 opacity-40">
                  <MessageSquare className="w-12 h-12 text-emerald-500" />
                  <p className="text-sm font-medium text-slate-300">Ask me anything about your fitness journey!</p>
                </div>
              )}
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={cn(
                    "flex gap-3 max-w-[85%]",
                    msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
                  )}
                >
                  <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-1",
                    msg.role === 'user' ? "bg-slate-800" : "bg-emerald-500"
                  )}>
                    {msg.role === 'user' ? <User className="w-4 h-4 text-slate-400" /> : <Bot className="w-4 h-4 text-black" />}
                  </div>
                  <div className={cn(
                    "p-4 rounded-2xl text-sm leading-relaxed",
                    msg.role === 'user' ? "bg-slate-800 text-slate-100 rounded-tr-none" : "bg-slate-900 border border-slate-800 text-slate-100 rounded-tl-none"
                  )}>
                    {msg.content}
                  </div>
                </div>
              ))}
              {sendingChat && (
                <div className="flex gap-3 max-w-[85%] animate-pulse">
                  <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 text-black" />
                  </div>
                  <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl rounded-tl-none text-sm italic text-slate-500">
                    Typing...
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <form onSubmit={handleSendChat} className="p-6 border-t border-slate-800 bg-slate-900/50 flex gap-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question..."
                className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-emerald-500/50 transition-colors"
                disabled={sendingChat}
              />
              <button 
                type="submit"
                disabled={!input.trim() || sendingChat}
                className="p-3 bg-emerald-500 text-black rounded-xl hover:bg-emerald-400 active:scale-95 transition-all disabled:opacity-50"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        )}
      </div>
    </>
  )
}

function X({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}
