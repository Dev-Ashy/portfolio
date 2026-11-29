import React, { useState } from 'react'
import { FinanceTracker } from './components/finance-tracker/FinanceTracker'
import { Calculator } from './components/calculator/Calculator'
import { QRGenerator } from './components/qr-generator/QRGenerator'
import { ChatApp } from './components/real-time-chat/ChatApp'
import { AlgorithmVisualizer } from './components/algorithm-visualizer/AlgorithmVisualizer'
import { MultiPlatformChat } from './components/multi-platform-chat/MultiPlatformChat'
import { CodeReviewAssistant } from './components/ai-code-review/CodeReviewAssistant'

function App() {
  const [view, setView] = useState<'calculator' | 'finance' | 'qr' | 'chat' | 'algorithm' | 'todo' | 'multi-chat' | 'code-review' | null>(null)
  
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <h1 style={{ marginBottom: '24px' }}>Dev-Ashy Portfolio - All Phases</h1>
      
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <button
          onClick={() => setView('calculator')}
          style={{ padding: '6px 12px', background: view === 'calculator' ? '#3B82F6' : '#e5e7eb', color: view === 'calculator' ? 'white' : '#333', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}
        >
         Calc
        </button>
        <button
          onClick={() => setView('finance')}
          style={{ padding: '6px 12px', background: view === 'finance' ? '#3B82F6' : '#e5e7eb', color: view === 'finance' ? 'white' : '#333', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}
        >
         Finance
        </button>
        <button
          onClick={() => setView('qr')}
          style={{ padding: '6px 12px', background: view === 'qr' ? '#3B82F6' : '#e5e7eb', color: view === 'qr' ? 'white' : '#333', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}
        >
         QR
        </button>
        <button
          onClick={() => setView('chat')}
          style={{ padding: '6px 12px', background: view === 'chat' ? '#3B82F6' : '#e5e7eb', color: view === 'chat' ? 'white' : '#333', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}
        >
         Chat
        </button>
        <button
          onClick={() => setView('algorithm')}
          style={{ padding: '6px 12px', background: view === 'algorithm' ? '#3B82F6' : '#e5e7eb', color: view === 'algorithm' ? 'white' : '#333', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}
        >
         Algo
        </button>
        <button
          onClick={() => setView('todo')}
          style={{ padding: '6px 12px', background: view === 'todo' ? '#3B82F6' : '#e5e7eb', color: view === 'todo' ? 'white' : '#333', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}
        >
         Todo
        </button>
        <button
          onClick={() => setView('multi-chat')}
          style={{ padding: '6px 12px', background: view === 'multi-chat' ? '#3B82F6' : '#e5e7eb', color: view === 'multi-chat' ? 'white' : '#333', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}
        >
         Multi
        </button>
        <button
          onClick={() => setView('code-review')}
          style={{ padding: '6px 12px', background: view === 'code-review' ? '#3B82F6' : '#e5e7eb', color: view === 'code-review' ? 'white' : '#333', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}
        >
         Code
        </button>
      </div>
      
      {view === 'calculator' && <Calculator />}
      {view === 'finance' && <FinanceTracker />}
      {view === 'qr' && <QRGenerator />}
      {view === 'chat' && <ChatApp />}
      {view === 'algorithm' && <AlgorithmVisualizer />}
      {view === 'todo' && <TodoList />}
      {view === 'multi-chat' && <MultiPlatformChat />}
      {view === 'code-review' && <CodeReviewAssistant />}
    </div>
  )
}

export default App
