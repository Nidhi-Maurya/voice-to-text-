import React from 'react'
import useSpeechRecognition from '../hooks/useSpeechRecognition'
import { formatTime } from '../utils/formatTime'

const VoiceToTextConverter = () => {
  const { transcript, listening, toggleListening, error } = useSpeechRecognition()
  const [copied, setCopied] = React.useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(transcript)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="w-full max-w-md p-6 bg-white rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          🎙️ Voice to Text Converter
        </h1>

        {error && (
          <div className="p-3 mb-4 text-red-700 bg-red-100 rounded-lg text-center">
            ⚠️ {error}
          </div>
        )}

        <div className="mb-4 p-4 bg-gray-50 border rounded-lg min-h-[150px]">
          <p className="text-gray-700 text-lg break-words">
            {transcript || 'Your speech will appear here...'}
          </p>
        </div>

        <div className="flex flex-col gap-4 w-full">
          <button
            onClick={toggleListening}
            className={`w-full py-3 px-4 rounded-lg font-semibold flex items-center justify-center ${
              listening
                ? 'bg-red-500 hover:bg-red-600 text-white'
                : 'bg-blue-500 hover:bg-blue-600 text-white'
            }`}
          >
            {listening ? '🛑 Stop Listening' : '🎤 Start Listening'}
          </button>

          <button
            onClick={handleCopy}
            className="w-full py-3 px-4 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold flex items-center justify-center"
          >
            {copied ? '✅ Copied!' : '📋 Copy Text'}
          </button>
        </div>

        <div className="mt-6 text-sm text-gray-500 text-center">
          {listening ? 'Listening... Speak now.' : 'Click "Start Listening" to begin.'}
        </div>
      </div>
    </div>
  )
}

export default VoiceToTextConverter