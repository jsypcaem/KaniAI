'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, Camera } from 'lucide-react';

interface QRScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScan: (vitals: {
    systolic: string;
    diastolic: string;
    temperature: string;
    heartRate: string;
    respiratoryRate: string;
    oxygenSaturation: string;
  }) => void;
}

export function QRScannerModal({ isOpen, onClose, onScan }: QRScannerModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const startCamera = async () => {
    try {
      setError('');
      setIsLoading(true);
      setCameraActive(true);

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });

      // Delay setting srcObject to ensure video element is rendered
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          scanQRCode();
        }
      }, 100);
    } catch (err) {
      setCameraActive(false);
      setError('Unable to access camera. Please allow camera permissions and try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setCameraActive(false);
  };

  const scanQRCode = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const video = videoRef.current;
    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    const scan = () => {
      if (!cameraActive) return;

      try {
        // Draw video frame to canvas
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        canvas.toBlob(async (blob) => {
          if (!blob) {
            requestAnimationFrame(scan);
            return;
          }

          try {
            const formData = new FormData();
            formData.append('file', blob);

            const response = await fetch('https://api.qrserver.com/v1/read-qr-code/', {
              method: 'POST',
              body: formData,
            });

            const data = await response.json();

            if (data[0]?.symbol?.[0]?.data) {
              const qrData = JSON.parse(decodeURIComponent(data[0].symbol[0].data));
              stopCamera();
              onScan({
                systolic: qrData.systolic.toString(),
                diastolic: qrData.diastolic.toString(),
                temperature: qrData.temperature.toString(),
                heartRate: qrData.heartRate.toString(),
                respiratoryRate: qrData.respiratoryRate.toString(),
                oxygenSaturation: qrData.oxygenSaturation.toString(),
              });
              onClose();
            } else {
              requestAnimationFrame(scan);
            }
          } catch {
            requestAnimationFrame(scan);
          }
        });
      } catch {
        requestAnimationFrame(scan);
      }
    };

    requestAnimationFrame(scan);
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('https://api.qrserver.com/v1/read-qr-code/', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data[0]?.symbol?.[0]?.data) {
        const qrData = JSON.parse(decodeURIComponent(data[0].symbol[0].data));
        onScan({
          systolic: qrData.systolic.toString(),
          diastolic: qrData.diastolic.toString(),
          temperature: qrData.temperature.toString(),
          heartRate: qrData.heartRate.toString(),
          respiratoryRate: qrData.respiratoryRate.toString(),
          oxygenSaturation: qrData.oxygenSaturation.toString(),
        });
        onClose();
      } else {
        setError('Could not read QR code. Please try again.');
      }
    } catch (err) {
      setError('Failed to scan QR code. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    return () => {
      if (cameraActive) {
        stopCamera();
      }
    };
  }, []);

  if (!isOpen) return null;

  return (
    <>
      {/* Video element always in DOM */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: cameraActive ? 'block' : 'none',
          zIndex: 48
        }}
      />

      <canvas
        ref={canvasRef}
        width={320}
        height={320}
        style={{ display: 'none' }}
      />

      {cameraActive && (
        <div
          className="fixed inset-0 z-50 bg-black/30"
          style={{ width: '100vw', height: '100vh', pointerEvents: 'none' }}
        >
          <button
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="absolute top-4 right-4 z-50 bg-red-600 hover:bg-red-700 p-3 rounded-full pointer-events-auto"
            style={{ pointerEvents: 'auto' }}
          >
            <X className="w-6 h-6 text-white" />
          </button>

          <p className="absolute top-6 left-6 text-white text-sm font-semibold z-50">
            Point camera at QR code
          </p>

          <Button
            onClick={stopCamera}
            className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-50 px-8 h-12 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl pointer-events-auto"
            style={{ pointerEvents: 'auto' }}
          >
            Cancel Scan
          </Button>
        </div>
      )}

      {!cameraActive && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card className="w-full max-w-sm border border-border rounded-xl shadow-2xl bg-white">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="font-heading">Scan QR Code</CardTitle>
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-5 h-5" />
              </button>
            </CardHeader>

            <CardContent className="space-y-4">
              <p className="text-sm text-gray-600">
                Start scanning by opening your camera or select an image
              </p>

              <Button
                onClick={startCamera}
                disabled={isLoading}
                className="w-full h-11 bg-gradient-to-r from-[hsl(204,75%,38%)] to-[hsl(174,85%,36%)] hover:from-[hsl(204,75%,33%)] hover:to-[hsl(174,85%,30%)] text-white font-semibold rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Camera className="w-5 h-5" />
                {isLoading ? 'Opening Camera...' : 'Open Camera'}
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">or</span>
                </div>
              </div>

              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-[hsl(204,75%,38%)] rounded-xl p-6 cursor-pointer hover:bg-[hsl(204,75%,96%)] transition-colors"
              >
                <Camera className="w-10 h-10 text-[hsl(204,75%,38%)] mx-auto mb-2 opacity-50" />
                <p className="text-sm font-semibold text-gray-700">
                  Select Image
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Choose QR code from gallery
                </p>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                disabled={isLoading}
              />

              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              )}

              <Button
                onClick={onClose}
                variant="outline"
                className="w-full rounded-xl"
              >
                Close
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}
