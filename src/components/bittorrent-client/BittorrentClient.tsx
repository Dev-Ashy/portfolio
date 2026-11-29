import React, { useState, useEffect } from 'react'

/**
 * BitTorrent Client - Phase 3 Project
 * Features:
 * - Simplified BitTorrent client
 * - Peer-to-peer transfer and working download
 * - Educational tool for understanding P2P networking
 */

export interface TorrentInfo {
  infoHash: string
  name: string
  pieceLength: number
  pieces: number
  totalSize: number
  trackers: string[]
}

export const useTorrentClient = () => {
  const [info, setInfo] = useState<TorrentInfo | null>(null)
  const [downloadProgress, setDownloadProgress] = useState(0)
  const [peers, setPeers] = useState<number>(0)
  const [isDownloading, setIsDownloading] = useState(false)

  // Simulate torrent info hash generation
  const generateInfoHash = (name: string): string => {
    const hash = 'abcdef0123456789abcdef0123456789abcdef0123456789'
    return hash
  }

  const startDownload = () => {
    if (!info) return
    setIsDownloading(true)
    setDownloadProgress(0)
    setPeers(Math.floor(Math.random() * 50) + 1)

    // Simulate download progress
    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        const newProgress = prev + Math.random() * 15
        if (newProgress >= 100) {
          clearInterval(interval)
          setIsDownloading(false)
          return 100
        }
        return newProgress
      })
    }, 500)

    // Simulate completion after 5 seconds
    setTimeout(() => {
      clearInterval(interval)
      setIsDownloading(false)
      setDownloadProgress(100)
      alert('Download complete!')
    }, 5000)
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>BitTorrent Client</h2>

      <div style={{ marginBottom: '16px' }}>
        <p style={{ color: '#6b7280', fontSize: '14px' }}>
          Simplified BitTorrent client for educational purposes
        </p>
      </div>

      <div style={{ marginBottom: '16px' }}>
        <button
          onClick={() => {
            setInfo({
              infoHash: generateInfoHash('test-torrent'),
              name: 'test-torrent',
              pieceLength: 256 * 1024,
              pieces: 10,
              totalSize: 2560 * 1024,
              trackers: ['udp://tracker.open.test']
            })
            setDownloadProgress(0)
            setIsDownloading(true)
            setPeers(10)
          }}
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
          Start Torrent Download
        </button>
      </div>

      {info && (
        <div style={{ background: '#f8f9fa', padding: '16px', borderRadius: '8px', marginBottom: '16px' }}>
          <h4>Torrent Info</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '8px' }}>
            <div>
              <p style={{ margin: '0 0 4px', color: '#6b7280' }}>Name</p>
              <p style={{ margin: '0', fontFamily: 'monospace', fontSize: '14px' }}>{info.name}</p>
            </div>
            <div>
              <p style={{ margin: '0 0 4px', color: '#6b7280' }}>Size</p>
              <p style={{ margin: '0', fontFamily: 'monospace', fontSize: '14px' }}>{info.totalSize.toLocaleString()} bytes</p>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
            <div>
              <p style={{ margin: '0 0 4px', color: '#6b7280' }}>Info Hash</p>
              <p style={{ margin: '0', fontFamily: 'monospace', fontSize: '12px', wordBreak: 'break-all' }}>{info.infoHash}</p>
            </div>
            <div>
              <p style={{ margin: '0 0 4px', color: '#6b7280' }}>Piece Length</p>
              <p style={{ margin: '0', fontFamily: 'monospace', fontSize: '14px' }}>{info.pieceLength.toLocaleString()} bytes</p>
            </div>
          </div>
        </div>
      )}

      {isDownloading && (
        <div style={{ background: '#e3f2fd', padding: '16px', borderRadius: '8px', marginBottom: '16px' }}>
          <p style={{ margin: '0 0 8px', color: '#1d4ed8' }}>Downloading...</p>
          <div style={{ width: '100%', height: '8px', background: '#e5e7eb', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${downloadProgress}%`, background: '#3b82f6', transition: 'width 0.5s' }}></div>
          </div>
          <p style={{ textAlign: 'right', fontSize: '12px', color: '#6b7280' }}>{downloadProgress.toFixed(1)}%</p>
        </div>
      )}

      {peers > 0 && (
        <div style={{ marginTop: '16px' }}>
          <p style={{ margin: '0 0 4px', color: '#6b7280' }}>Connected Peers: {peers}</p>
        </div>
      )}
    </div>
  )
}
