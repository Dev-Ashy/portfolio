import React, { useState } from 'react'

/**
 * AI Doc and Script Generator - Phase 3 Project
 * Features:
 * - Generates READMEs and install docs for GitHub repos
 * - Writes Python scripts
 * - Helper that writes various scripts
 */

export interface DocGenerationRequest {
  type: 'readme' | 'install' | 'python-script' | 'javascript-script'
  repoName: string
  description: string
  features: string[]
}

export const generateDoc = (type: string, req: any): string => {
  switch (type) {
    case 'readme':
      return `# ${req.repoName}

## Description
${req.description}

## Features
${req.features.map((f: string) => `- ${f}`).join('\n')}

## Installation
\`\`\`bash
npm install ${req.repoName}
\`\`\`

## Usage
Simple usage of the generated package.
`
    case 'install':
      return `# Installation Instructions for ${req.repoName}

1. Clone the repository:
\`\`\`bash
git clone https://github.com/username/${req.repoName}.git
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Run the application:
\`\`\`bash
npm start
\`\`\`

## Verification
Run the following to verify installation:
\`\`\`bash
npm run verify
\`\`\`
`
    case 'python-script':
      return `#!/usr/bin/env python3
"""${req.repoName}

Generated Python script for: ${req.description}

Features:
${req.features.map((f: string) => `- ${f}`).join('\n')}
"""
import sys
import os

def main():
    print("Hello from the generated script!")
    print(f"Script: {req.repoName}")
    print(f"Description: {req.description}")

if __name__ == '__main__':
    main()
`
    case 'javascript-script':
      return `// ${req.repoName}
// Generated JavaScript script for: ${req.description}

// Features:
// ${req.features.map((f: string) => `- ${f}`).join('\n')}

const main = () => {
  console.log("Hello from the generated script!");
  console.log("Script: ", ${req.repoName});
  console.log("Description: ", ${req.description});
};

main();
`
  }
}

export const AIDocGenerator: React.FC = () => {
  const [requestType, setRequestType] = useState<'readme' | 'install' | 'python-script' | 'javascript-script'>('readme')
  const [repoName, setRepoName] = useState('')
  const [description, setDescription] = useState('')
  const [features, setFeatures] = useState<string[]>([])
  const [generated, setGenerated] = useState<string>('')
  const [loading, setLoading] = useState(false)

  const handleGenerate = () => {
    if (!repoName.trim() || !description.trim()) {
      alert('Please fill in all required fields')
      return
    }
    setLoading(true)
    setGenerated('')

    setGenerated(generateDoc(requestType, {
      type: requestType,
      repoName,
      description,
      features
    }))

    setLoading(false)
  }

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>AI Doc and Script Generator</h2>

      <div style={{ marginBottom: '16px' }}>
        <select
          value={requestType}
          onChange={(e) => setRequestType(e.target.value as any)}
          style={{ padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
        >
          <option value="readme">README Generator</option>
          <option value="install">Install Doc Generator</option>
          <option value="python-script">Python Script Generator</option>
          <option value="javascript-script">JavaScript Script Generator</option>
        </select>
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label>Repository Name</label>
        <input
          value={repoName}
          onChange={(e) => setRepoName(e.target.value)}
          placeholder="e.g., my-awesome-tool"
          style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '8px' }}
        />
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label>Description</label>
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe what this repo does"
          style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px', marginBottom: '8px' }}
        />
      </div>

      <div style={{ marginBottom: '16px' }}>
        <label>Features (one per line, comma separated)</label>
        <textarea
          value={features.join('\n')}
          onChange={(e) => setFeatures(e.target.value.split('\n').filter((f: string) => f.trim()))}
          style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px', height: '100px', marginBottom: '8px' }}
        />
      </div>

      <button
        onClick={handleGenerate}
        disabled={loading}
        style={{
          padding: '10px 20px',
          background: loading ? '#6b7280' : '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: loading ? 'not-allowed' : 'pointer',
          fontSize: '14px'
        }}
      >
        {loading ? 'Generating...' : 'Generate Documentation'}
      </button>
    </div>

    {generated && !loading && (
      <div style={{ marginTop: '20px', padding: '16px', background: '#f0f4ff', borderRadius: '8px' }}>
        <h3>Generated Output</h3>
        <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'monospace', padding: '12px', background: '#fff', borderRadius: '4px', border: '1px solid #bfdbfe' }}>
          {generated}
        </pre>
      </div>
    </div>
  )
}
