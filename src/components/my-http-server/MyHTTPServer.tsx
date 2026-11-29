import React, { useState } from 'react'

/**
 * My Own HTTP Server - Phase 3 Project
 * Features:
 * - Parse HTTP requests at protocol level
 * - Serve static files
 * - Route paths
 */

export interface HTTPRequest {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE'
  path: string
  protocol: string
  headers: { [key: string]: string }
  body: string
}

export const MyHTTPServer: React.FC = () => {
  const [logs, setLogs] = useState<Array<{method: string, path: string, time: string}>>([])
  const [input, setInput] = useState<'request'>('request')
  const [response, setResponse] = useState<'Hello World'>

  const handleRequest = () => {
    const mode = input
    let logEntry = { method: '', path: '', time: new Date().toLocaleTimeString() }

    if (mode === 'request') {
      // Simulate an incoming GET request
      logEntry = {
        method: 'GET',
        path: '/api/data',
        time: new Date().toLocaleTimeString()
      }
    } else if (mode === 'static') {
      // Simulate serving a static file
      logEntry = {
        method: 'GET',
        path '/index.html',
        time: new Date().toLocaleTimeString()
      }
    }

    setLogs(prev => [logEntry, ...logs.slice(0, 99)]) // Keep last 100

    // Generate response based on route
    if (logEntry.path === '/api/data') {
      setResponse(JSON.stringify({ status: 'ok', message: 'HTTP Server running' }))
    } else if (logEntry.path === '/') {
      setResponse('<h1>My HTTP Server</h1><p>Welcome to the home page</p>')
    } else {
      setResponse(`<h1>404 Not Found</h1><p>The path ${logEntry.path} does not exist</p>`)
    }
  }

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>My Own HTTP Server</h2>

      <div style={{ marginBottom: '16px' }}>
        <label>
          <input
            type="radio"
            checked={input === 'request'}
            onChange={() => setInput('request')}
            value="request"
          />
          Simulate Incoming Request
        </label>
        <label>
          <input
            type="radio"
            checked={input === 'static'}
            onChange={() => setInput('static')}
            value="static"
          />
          Serve Static File
        </label>
      </div>

      <div style={{ background: '#f8f9fa', padding: '16px', borderRadius: '8px', marginBottom: '16px' }}>
        <p style={{ margin: '0 0 8px', color: '#6b7280' }}>Request Log (most recent)</p>
        <div style={{ height: '120px', overflow: 'auto', fontSize: '12px', background: '#fff', border: '1px solid #e5e7eb', borderRadius: '4px' }}>
          {logs.map((log, i) => (
            <div key={i} style={{ padding: '4px 8px', borderBottom: '1px solid #eee' }}>
              <span style={{ color: '#6b7280', fontSize: '10px' }}>{log.time}</span> {log.method} {log.path}
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: '#f0f4ff', padding: '16px', borderRadius: '8px', marginBottom: '16px' }}>
        <p style={{ margin: '0 0 8px', color: '#3b82f6', fontWeight: 'bold' }}>Response</p>
        <textarea
          value={response}
          style={{ width: '100%', height: '100px', padding: '8px', border: '1px solid #ddd', borderRadius: '6px', fontFamily: 'monospace', fontSize: '14px', resize: 'vertical' }}
        />
      </div>

      <div style={{ marginTop: '16px' }}>
        <button
          onClick={handleRequest}
          style={{
            padding: '10px 20px',
            background: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          Process Request
        </button>
      </div>
    </div>
  )
}
