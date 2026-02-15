'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Mic, Square, Play, RotateCcw, Loader } from 'lucide-react';

interface VoiceRecorderProps {
  onRecordComplete: (audioBlob: Blob, transcript?: string) => void;
  language?: string;
}

export function VoiceRecorder({ onRecordComplete, language = 'en' }: VoiceRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<Uint8Array | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Initialize audio recording
  const startRecording = async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/wav' });
        setAudioBlob(blob);
        stream.getTracks().forEach((track) => track.stop());
      };

      // Setup audio context for waveform visualization
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 256;
      source.connect(analyserRef.current);

      dataArrayRef.current = new Uint8Array(analyserRef.current.frequencyBinCount);

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);

      // Start waveform animation
      drawWaveform();
    } catch (err) {
      setError('Microphone access denied. Please allow microphone permissions.');
      console.error('Recording error:', err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) clearInterval(timerRef.current);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    }
  };

  const drawWaveform = () => {
    const canvas = canvasRef.current;
    if (!canvas || !analyserRef.current || !dataArrayRef.current) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    analyserRef.current.getByteFrequencyData(dataArrayRef.current);

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    const barWidth = width / dataArrayRef.current.length;
    ctx.fillStyle = '#0d9488';

    for (let i = 0; i < dataArrayRef.current.length; i++) {
      const value = dataArrayRef.current[i];
      const barHeight = (value / 255) * height;
      ctx.fillRect(i * barWidth, height - barHeight, barWidth - 1, barHeight);
    }

    animationFrameRef.current = requestAnimationFrame(drawWaveform);
  };

  const handleSubmit = async () => {
    if (!audioBlob) return;

    setIsProcessing(true);
    try {
      // Simulate API call to transcribe
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Mock transcription
      const mockTranscript = {
        original: language === 'hi'
          ? 'मुझे सीने में दर्द है, बाएं हाथ में जा रहा है'
          : 'I have severe chest pain radiating to my left arm',
        translated: 'I have severe chest pain radiating to my left arm',
        language: language,
        confidence: 0.94,
      };

      onRecordComplete(audioBlob, JSON.stringify(mockTranscript));
      setAudioBlob(null);
      setRecordingTime(0);
    } catch (err) {
      setError('Failed to process audio. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-4">
      {error && (
        <Card className="border-2 border-red-300 bg-red-50 animate-scale-in">
          <CardContent className="p-4">
            <p className="text-red-800 font-semibold">{error}</p>
          </CardContent>
        </Card>
      )}

      <Card className="border-2 border-gray-200">
        <CardContent className="p-8">
          {/* Recording State */}
          {isRecording && (
            <div className="text-center space-y-4">
              {/* Recording Indicator */}
              <div className="flex justify-center">
                <div className="animate-pulse bg-gradient-to-br from-red-500 to-red-600 rounded-full p-6 ring-4 ring-red-200">
                  <Mic className="w-12 h-12 text-white" />
                </div>
              </div>

              {/* Timer */}
              <div className="text-4xl font-bold text-red-600 font-mono">
                {formatTime(recordingTime)}
              </div>

              {/* Waveform */}
              <canvas
                ref={canvasRef}
                width={300}
                height={80}
                className="w-full rounded-xl border border-border bg-gray-50"
              />

              {/* Stop Button */}
              <Button
                onClick={stopRecording}
                className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold py-6 btn-press rounded-xl"
                size="lg"
              >
                <Square className="w-5 h-5 mr-2" />
                STOP RECORDING
              </Button>
            </div>
          )}

          {/* Idle State */}
          {!isRecording && !audioBlob && (
            <div className="text-center space-y-6">
              <div className="flex justify-center">
                <button
                  onClick={startRecording}
                  className="relative group btn-press"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-accent to-accent/80 rounded-full blur-lg group-hover:blur-xl transition opacity-75 group-hover:opacity-100"></div>
                  <div className="relative bg-gradient-to-br from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70 rounded-full p-8 transition">
                    <Mic className="w-16 h-16 text-white" />
                  </div>
                </button>
              </div>

              <div>
                <p className="text-xl font-bold text-gray-900">TAP TO SPEAK</p>
                <p className="text-sm text-gray-600 mt-2">
                  Describe all symptoms in detail ({language === 'hi' ? 'हिंदी' : language === 'ta' ? 'தமிழ்' : 'English'})
                </p>
              </div>
            </div>
          )}

          {/* Recorded State */}
          {audioBlob && !isRecording && (
            <div className="text-center space-y-4 animate-fade-in-up">
              <div className="flex justify-center">
                <div className="bg-green-50 rounded-full p-6 ring-4 ring-green-200">
                  <Mic className="w-12 h-12 text-green-600" />
                </div>
              </div>

              <div>
                <p className="text-lg font-semibold text-gray-900">Recording Complete</p>
                <p className="text-sm text-gray-600 mt-1">Duration: {formatTime(recordingTime)}</p>
              </div>

              {/* Playback */}
              <div className="bg-gray-50 rounded-xl p-4">
                <audio
                  src={URL.createObjectURL(audioBlob)}
                  controls
                  className="w-full"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button
                  onClick={() => {
                    setAudioBlob(null);
                    setRecordingTime(0);
                  }}
                  variant="outline"
                  className="flex-1 btn-press rounded-xl"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  RE-RECORD
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={isProcessing}
                  className="flex-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold btn-press rounded-xl"
                >
                  {isProcessing ? (
                    <>
                      <Loader className="w-4 h-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      SUBMIT
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
