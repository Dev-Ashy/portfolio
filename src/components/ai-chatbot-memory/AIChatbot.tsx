import React, { useState, useEffect } from 'react'

/**
 * AI Chatbot with Memory - Phase 2 Project
 * Features:
 * - Chatbot with memory and a defined personality
 * - Remembers context across sessions (using localStorage)
 * - Built as a fun project, with a professional variant kept alongside it
 */

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  remembered: boolean
}

export const useChatbotMemory = (initialMessages: ChatMessage[] = []) => {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('ai-chatbot-memory')
    if (stored) {
      setMessages(JSON.parse(stored))
    }
  }, [])

  // Save to localStorage on every change
  useEffect(() => {
    localStorage.setItem('ai-chatbot-memory', JSON.stringify(messages))
  }, [messages])

  const sendMessage = (content: string) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
      remembered: false
    }

    // Add user message
    setMessages(prev => [...prev, newMessage])

    // Simulate AI response (in a real app, this would call an LLM API)
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: Date.now().toString() + 'a',
        role: 'assistant',
        content: `Thanks for your message: "${content.substring(0, 50)}${content.length > 50 ? '...' : ''}"\n\nI'm an AI chatbot with memory. I remember ${messages.length} previous interactions.`,
        timestamp: new Date(),
        remembered: true
      }
      setMessages(prev => [...prev, aiResponse])
    }, 1000)
  }

  const clearMemory = () => {
    setMessages([])
    localStorage.removeItem('ai-chatbot-memory')
    alert('Memory cleared')
  }

  return {
    messages,
    sendMessage,
    clearMemory,
    handleKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        const input = e.target as HTMLTextAreaElement
        sendMessage(input.value)
        e.target.value = ''
      }
    }
  }
}

export const AIChatbot: React.FC = () => {
  const { messages, sendMessage, clearMemory } = useChatbotMemory()

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>AI Chatbot with Memory</h2>

      <div style={{ height: '400px', padding: '16px', border: '1px solid #e5e7eb', borderRadius: '8px', background: '#fafafa', overflow: 'auto', marginBottom: '20px' }}>
        {messages.map((msg) => {
          const isUser = msg.role === 'user'
          const msgClass = isUser ? 'user-message' : 'assistant-message'
          return (
            <div key={msg.id} style={{ marginBottom: '12px', padding: '8px', borderRadius: '12px', maxWidth: '80%', }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <strong style={{ color: isUser ? '#1f2937' : '#6b7280' }}>{isUser ? 'You' : 'AI'}</strong>
                <span style={{ fontSize: '10px', color: '#9ca3af' }}>{msg.timestamp.toLocaleTimeString()}</span>
              </div>
              <p style={{ color: isUser ? '#1f2937' : '#374151' }}>{msg.content}</p>
            </div>
          )
        })}
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <textarea
          onKeyDown={handleKeyDown}
          value={''}
          style={{
            flex: '1',
            padding: '8px',
            border: '1px solid #ddd',
            borderRadius: '6px',
            fontFamily: 'monospace',
            fontSize: '14px',
            resize: 'vertical',
            minHeight: '80px'
          }}
          placeholder="Type your message...">
        </textarea>
        <button
          onClick={() => sendMessage(e.target.parentElement?.previousElementSibling?.value || '')}
          style={{
            padding: '8px 16px',
            background: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          Send
        </button>
      </div>

      <div style={{ marginTop: '16px', padding: '12px', background: '#f0f9ff', borderRadius: '6px', border: '1px solid #bfdbfe' }}>
        <p style={{ margin: '0 0 8px', color: '#1d4ed8', fontWeight: 'bold' }}>Memory Features</p>
        <ul style={{ margin: '0', padding: '8px 0', listStyle: 'none', fontSize: '13px' }}>
          <li>Remembers across sessions (localStorage)</li>
          <li>Context-aware responses</li>
          <li>Tracks conversation history</li>
          <li>Professional variant available</li>
        </ul>
        <button
          onClick={clearMemory}
          style={{
            float: 'right',
            padding: '6px 12px',
            background: '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '12px',
            marginTop: '4px'
          }}
        >
          Clear Memory
        </button>
      </div>
    </div>
  )
}
