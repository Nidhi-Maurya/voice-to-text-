import { useState, useEffect, useCallback } from 'react'

function useSpeechRecognition() {
  const [transcript, setTranscript] = useState('')
  const [listening, setListening] = useState(false)
  const [error, setError] = useState(null)

  const recognition = useCallback(() => {
    const recognition = new window.SpeechRecognition() || new window.webkitSpeechRecognition()
    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang = 'en-US'

    recognition.onresult = (event) => {
      let finalTranscript = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript + ' '
        }
      }
      setTranscript((prev) => prev + finalTranscript)
    }

    recognition.onerror = (event) => {
      setError(`Speech recognition error: ${event.error}`)
      setListening(false)
    }

    recognition.onend = () => {
      setListening(false)
    }

    return recognition
  }, [])

  const toggleListening = useCallback(() => {
    const rec = recognition()
    if (listening) {
      rec.stop()
    } else {
      setTranscript('')
      rec.start()
    }
    setListening((prev) => !prev)
  }, [listening, recognition])

  useEffect(() => {
    if (typeof window === 'undefined') return

    if (!('SpeechRecognition' in window && 'webkitSpeechRecognition' in window)) {
      setError('Speech recognition is not supported in this browser.')
    }
  }, [])

  return { transcript, listening, toggleListening, error }
}

export default useSpeechRecognition