import { useState } from 'react'
import './index.css'
import ModelViewer from './components/ModelViewer'
import GenerateForm from './components/GenerateForm'

function App() {
  const [modelUrl, setModelUrl] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleGenerate = async (type, params) => {
    setLoading(true)
    setError(null)
    setModelUrl(null)

    try {
      // TODO: Replace with actual API URL from Render.com
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8080'

      const response = await fetch(`${apiUrl}/api/generate/${type}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
      })

      if (!response.ok) {
        throw new Error(`Generation failed: ${response.statusText}`)
      }

      const blob = await response.blob()
      const url = URL.createObjectURL(blob)
      setModelUrl(url)
    } catch (err) {
      setError(err.message)
      console.error('Error generating model:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = () => {
    if (!modelUrl) return

    const link = document.createElement('a')
    link.href = modelUrl
    link.download = 'model.stl'
    link.click()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
      {/* Header */}
      <header className="border-b border-dark-700 backdrop-blur-lg bg-dark-900/50">
        <div className="container mx-auto px-6 py-4">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
            PicoGK Web
          </h1>
          <p className="text-dark-400 text-sm mt-1">
            AI-Powered 3D Model Generator
          </p>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Panel - Form */}
          <div className="space-y-6">
            <div className="bg-dark-800/50 backdrop-blur-lg rounded-2xl border border-dark-700 p-6 shadow-2xl animate-fade-in">
              <h2 className="text-2xl font-semibold mb-6 text-dark-100">
                Generate Model
              </h2>
              <GenerateForm onGenerate={handleGenerate} loading={loading} />

              {error && (
                <div className="mt-4 p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm">
                  {error}
                </div>
              )}
            </div>

            {/* Download Button */}
            {modelUrl && (
              <button
                onClick={handleDownload}
                className="w-full py-3 px-6 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-primary-500/50 animate-fade-in"
              >
                Download STL
              </button>
            )}
          </div>

          {/* Right Panel - 3D Viewer */}
          <div className="bg-dark-800/50 backdrop-blur-lg rounded-2xl border border-dark-700 p-6 shadow-2xl animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <h2 className="text-2xl font-semibold mb-6 text-dark-100">
              3D Preview
            </h2>
            <div className="aspect-square bg-dark-900/50 rounded-xl overflow-hidden border border-dark-700">
              <ModelViewer modelUrl={modelUrl} loading={loading} />
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-dark-500 text-sm">
          <p>Powered by PicoGK • Free Cloud Deployment • Render.com + Netlify</p>
        </footer>
      </div>
    </div>
  )
}

export default App
