import React, { useState, useEffect } from 'react'

/**
 * Real-time Markdown Editor - Phase 2 Project
 * Features:
 * - Live preview as you type
 * - Split view: editor left, preview right
 * - Keyboard shortcuts (Ctrl+S to save, Ctrl+Enter to preview)
 */

export interface MarkdownState {
  content: string
  preview: string
  lastUpdated: Date
}

export const useMarkdownEditor = (initialContent: string = '') => {
  const [content, setContent] = useState(initialContent)
  const [preview, setPreview] = useState<string>('')
  const [isSaving, setIsSaving] = useState(false)

  // Initialize preview
  useEffect(() => {
    setPreview(markdownToHtml(initialContent))
  }, [content])

  // Save to localStorage
  useEffect(() => {
    const markdownToHtml = (markdown: string): string => {
      // Convert common markdown to HTML
      let html = markdown
        // Headers
        .replace(/^### (.+)$/gm, '<h3>$1</h3>')
        .replace(/^## (.+)$/gm, '<h2>$1</h2>')
        .replace(/^# (.+)$/gm, '<h1>$1</h1>')
        // Bold and Italic
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace/\*(.*?)\*/g, '<em>$1</em>')
        // Links
        .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2">$1</a>')
        // Paragraphs (simple split by double newline)
        .split(/\n\n/)
        .filter((p: string) => p.trim().length > 0)
        .map((p: string) => `<p>${p.replace(/<[^>]+>/g, '').replace(/&/g, '&').replace(/</g, '<').replace(/>/g, '>')}</p>`)
        .join('\n')
      return html
    }
    setPreview(markdownToHtml(content))
  }, [content])

  const save = () => {
    setIsSaving(true)
    localStorage.setItem('markdown-editor-content', content)
    setIsSaving(false)
    alert('Saved to localStorage')
  }

  return {
    content,
    setContent,
    preview,
    isSaving,
    save,
    handleKeyDown: (e: React.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault()
        save()
      }
    }
  }
}

export const MarkdownEditor: React.FC = () => {
  const { content, setContent, preview, isSaving, save } = useMarkdownEditor(
    '# Real-time Markdown Editor\n\n*Type above to see the preview update live.*'
  )

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Real-time Markdown Editor</h2>
      
      <div style={{ display: 'flex', gap: '8px', height: '500px' }}>
        <!-- Editor Pane -->
        <div style={{ flex: '1', height: '100%', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '16px', fontFamily: 'monospace', background: '#f8f9fa' }}>
          <p style={{ margin: '0 0 16px', color: '#6b7280' }}>Editor</p>
          <div
            style={{ height: '400px', overflow: 'auto', padding: '8px 12px 0', fontSize: '14px' }}
            contentEditable={true}
            onInput={(e) => setContent(e.target.textContent)}
            onKeyDown={handleKeyDown}
            style={{ outline: 'none' }}
          >
            {content}
          </div>
        </div>

        <!-- Preview Pane -->
        <div style={{ flex: '1', height: '100%', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '16px', background: '#fff', overflow: 'auto' }}>
          <p style={{ margin: '0 0 16px', color: '#6b7280' }}>Preview</p>
          <div
            style={{ width: '100%', lineHeight: '1.6', color: '#1f2937' }}
            dangerouslySetInnerHTML={{ __html: preview }}
          />
        </div>
      </div>

      <div style={{ marginTop: '20px', padding: '12px', background: '#f8f9fa', borderRadius: '6px' }}>
        <button
          onClick={save}
          style={{
            float: 'right',
            padding: '8px 16px',
            background: isSaving ? '#6b7280' : '#10b981',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: isSaving ? 'not-allowed' : 'pointer',
            fontSize: '14px'
          }}
          disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save'}
          </button>
          <span style={{ float: 'left', marginRight: '16px', color: '#6b7280', fontSize: '13px' }}>Auto-preview</span>
        </div>
      </div>

      <p style={{ marginTop: '20px', color: '#6b7280', fontSize: '12px' }}>
        Press Ctrl+S to save. Live preview updates as you type.
      </p>
    </div>
  )
}
