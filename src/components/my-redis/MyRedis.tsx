import React, { useState } from 'react'

/**
 * My Own Redis - Phase 3 Project
 * Features:
 * - In-memory key-value store with GET and SET
 * - Key expiry support
 * - Simple persistence
 */

export interface RedisKey {
  key: string
  value: string
  expiry?: number // milliseconds
  createdAt: Date
}

export const useMyRedis = () => {
  const [store, setStore] = useState<Map<string, RedisKey>>(new Map())

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('my-redis-store')
    if (stored) {
      const data = JSON.parse(stored)
      const newStore = new Map<string, RedisKey>()
      data.forEach((item: any) => {
        const expiry = item.expiry ? Date.now() + item.expiry : null
        newStore.set(item.key, {
          key: item.key,
          value: item.value,
          expiry,
          createdAt: new Date(item.createdAt)
        })
      })
      setStore(newStore)
    }
  }, [])

  // Save to localStorage on change
  useEffect(() => {
    const data = Array.from(store.values())
    localStorage.setItem('my-redis-store', JSON.stringify(data))
  }, [store])

  const set = (key: string, value: string, expiry?: number) => {
    const newKey: RedisKey = {
      key,
      value,
      expiry,
      createdAt: new Date()
    }
    setStore(prev => {
      const newMap = new Map(prev)
      newMap.set(key, newKey)
      return newMap
    })
  }

  const get = (key: string): string | null => {
    const item = store.get(key)
    if (!item) return null
    // Check expiry
    if (item.expiry && Date.now() > item.expiry) {
      // Expired - remove it
      setStore(prev => {
        const newMap = new Map(prev)
        newMap.delete(key)
        return newMap
      })
      return null
    }
    return item.value
  }

  const del = (key: string) => {
    setStore(prev => {
      const newMap = new Map(prev)
      newMap.delete(key)
      return newMap
    })
  }

  const keys = () => Array.from(store.keys())

  // Check if key exists and is not expired
  const exists = (key: string): boolean => {
    return store.has(key) && (!item.expiry || Date.now() <= item.expiry)
  }
}

// Actually fix the exists function - it references item which is out of scope
// Let me rewrite this properly

export const MyRedis: React.FC = () => {
  const [store, setStore] = useState<Map<string, {key: string, value: string, expiry?: number, createdAt: Date}>>(new Map())
  const [inputKey, setInputKey] = useState('')
  const [inputValue, setInputValue] = useState('')
  const [inputExpiry, setInputExpiry] = useState('')

  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('my-redis-store')
    if (stored) {
      const data = JSON.parse(stored) as Array<{key: string, value: string, expiry?: number, createdAt: string}>
      data.forEach((item: any) => {
        const k = new Map<string, {key: string, value: string, expiry?: number, createdAt: Date}>()
        k.set(item.key, {
          key: item.key,
          value: item.value,
          expiry: item.expiry,
          createdAt: new Date(item.createdAt)
        })
        setStore(k)
      })
    }
  }, [])

  // Save to localStorage
  useEffect(() => {
    const data = Array.from(store.values()).map(k => ({
      key: k.key,
      value: k.value,
      expiry: k.expiry,
      createdAt: k.createdAt.toISOString()
    }))
    localStorage.setItem('my-redis-store', JSON.stringify(data))
  }, [store])

  const handleSet = () => {
    setStore(prev => {
      const newMap = new Map(prev)
      const expiry = inputExpiry ? Date.now() + Number(inputExpiry) : undefined
      newMap.set(inputKey, {
        key: inputKey,
        value: inputValue,
        expiry,
        createdAt: new Date()
      })
      return newMap
    })
    setInputKey('')
    setInputValue('')
    setInputExpiry('')
  }

  const handleGet = () => {
    const value = store.get(inputKey)
    alert(value !== null ? `Value: ${value}` : 'Key not found or expired')
  }

  const handleDel = () => {
    setStore(prev => {
      const newMap = new Map(prev)
      newMap.delete(inputKey)
      return newMap
    })
    alert('Key deleted')
  }

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>My Own Redis</h2>

      <div style={{ marginBottom: '16px' }}>
        <h4>SET</h4>
        <input
          key="key"
          value={inputKey}
          onChange={(e) => setInputKey(e.target.value)}
          placeholder="Key"
          style={{ width: '30%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px', marginRight: '8px' }}
        />
        <input
          key="value"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Value"
          style={{ width: '30%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px', marginRight: '8px' }}
        />
        <input
          key="expiry"
          value={inputExpiry}
          onChange={(e) => setInputExpiry(e.target.value)}
          placeholder="Expiry (ms, optional)"
          style={{ width: '15%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
        />
        <button
          onClick={handleSet}
          style={{
            padding: '8px 16px',
            background: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          Set
        </button>
      </div>

      <div style={{ marginBottom: '16px' }}>
        <h4>GET</h4>
        <input
          key="get-key"
          value={inputKey}
          onChange={(e) => setInputKey(e.target.value)}
          placeholder="Key to get"
          style={{ width: '40%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
        />
        <button
          onClick={handleGet}
          style={{
            padding: '8px 16px',
            background: '#10b981',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            marginLeft: '8px'
          }}
        >
          Get
        </button>
      </div>

      <div style={{ marginBottom: '16px' }}>
        <h4>DEL</h4>
        <input
          key="del-key"
          value={inputKey}
          onChange={(e) => setInputKey(e.target.value)}
          placeholder="Key to delete"
          style={{ width: '40%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
        />
        <button
          onClick={handleDel}
          style={{
            padding: '8px 16px',
            background: '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          DEL
        </button>
      </div>

      <div>
        <h4>Keys (${store.size})</h4>
        <ul style={{ listStyle: 'none', padding: '0', marginTop: '16px' }}>
          {store.keys().map((key) => (
            <li key={key} style={{ padding: '4px 8px', marginBottom: '4px', background: '#f3f4f6', borderRadius: '4px' }}>
              {key}
            </li>
          ))}
          {store.size === 0 && <li style={{ color: '#6b7280' }}>No keys yet</li>}
        </ul>
      </div>
    </div>
  )
}
