import { useState, useCallback } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Camera as CameraIcon, RefreshCw, Scan, X, AlertCircle, SwitchCamera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useCamera } from '@/camera/useCamera';
import { useDetectDisease } from '@/hooks/useQueries';

export default function Camera() {
    const navigate = useNavigate();
    const [capturedFile, setCapturedFile] = useState<File | null>(null);
    const [capturedUrl, setCapturedUrl] = useState<string | null>(null);

    const {
        isActive,
        isSupported,
        error,
        isLoading,
        startCamera,
        stopCamera,
        capturePhoto,
        switchCamera,
        videoRef,
        canvasRef,
        currentFacingMode,
    } = useCamera({
        facingMode: 'environment',
        width: 1280,
        height: 720,
        quality: 0.9,
        format: 'image/jpeg',
    });

    const detectMutation = useDetectDisease();

    const handleCapture = useCallback(async () => {
        const file = await capturePhoto();
        if (file) {
            const url = URL.createObjectURL(file);
            setCapturedFile(file);
            setCapturedUrl(url);
            await stopCamera();
        }
    }, [capturePhoto, stopCamera]);

    const handleRetake = useCallback(async () => {
        if (capturedUrl) {
            URL.revokeObjectURL(capturedUrl);
        }
        setCapturedFile(null);
        setCapturedUrl(null);
        await startCamera();
    }, [capturedUrl, startCamera]);

    const handleAnalyze = useCallback(async () => {
        if (!capturedFile) return;

        const arrayBuffer = await capturedFile.arrayBuffer();
        const imageData = new Uint8Array(arrayBuffer);

        try {
            const result = await detectMutation.mutateAsync(imageData);
            navigate({
                to: '/results',
                state: {
                    result,
                    imageUrl: capturedUrl,
                },
            });
        } catch (err) {
            console.error('Detection failed:', err);
        }
    }, [capturedFile, capturedUrl, detectMutation, navigate]);

    const getErrorMessage = () => {
        if (!error) return null;
        switch (error.type) {
            case 'permission':
                return 'Camera permission was denied. Please allow camera access in your browser settings and try again.';
            case 'not-supported':
                return 'Camera is not supported in this browser. Please try a modern browser like Chrome or Firefox.';
            case 'not-found':
                return 'No camera device was found. Please connect a camera and try again.';
            default:
                return error.message || 'An unknown camera error occurred.';
        }
    };

    if (isSupported === false) {
        return (
            <div className="container mx-auto px-4 py-16 max-w-2xl">
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                        Camera is not supported in this browser. Please use a modern browser or try the Upload option instead.
                    </AlertDescription>
                </Alert>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-10 max-w-2xl">
            {/* Page Header */}
            <div className="mb-8 text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl leaf-gradient shadow-leaf mb-4">
                    <CameraIcon className="w-7 h-7 text-white" />
                </div>
                <h1 className="font-display text-3xl font-bold text-foreground mb-2">Live Camera</h1>
                <p className="text-muted-foreground">
                    Point your camera at a tomato leaf and capture a photo for disease analysis
                </p>
            </div>

            {/* Error Alert */}
            {error && (
                <Alert variant="destructive" className="mb-6">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{getErrorMessage()}</AlertDescription>
                </Alert>
            )}

            {/* Detection Error */}
            {detectMutation.isError && (
                <Alert variant="destructive" className="mb-6">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                        Analysis failed. Please try again.
                    </AlertDescription>
                </Alert>
            )}

            {/* Camera / Preview Area */}
            <div className="bg-card rounded-2xl border border-border shadow-leaf overflow-hidden mb-6">
                {capturedUrl ? (
                    /* Captured Image Preview */
                    <div className="relative">
                        <img
                            src={capturedUrl}
                            alt="Captured tomato leaf"
                            className="w-full object-contain max-h-[420px] bg-black"
                        />
                        <div className="absolute top-3 right-3">
                            <span className="bg-primary/90 text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm">
                                Captured
                            </span>
                        </div>
                    </div>
                ) : (
                    /* Camera Preview */
                    <div className="relative bg-black" style={{ aspectRatio: '16/9', minHeight: '280px' }}>
                        <video
                            ref={videoRef}
                            className="w-full h-full object-cover"
                            playsInline
                            muted
                            autoPlay
                        />
                        <canvas ref={canvasRef} className="hidden" />

                        {/* Camera inactive overlay */}
                        {!isActive && !isLoading && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 gap-4">
                                <CameraIcon className="w-12 h-12 text-white/40" />
                                <p className="text-white/60 text-sm">Camera is not active</p>
                            </div>
                        )}

                        {/* Loading overlay */}
                        {isLoading && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 gap-3">
                                <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                <p className="text-white/80 text-sm">Initializing camera…</p>
                            </div>
                        )}

                        {/* Live indicator */}
                        {isActive && (
                            <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
                                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse-green" />
                                <span className="text-white text-xs font-medium">LIVE</span>
                            </div>
                        )}

                        {/* Viewfinder overlay */}
                        {isActive && (
                            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                                <div className="w-48 h-48 border-2 border-white/30 rounded-2xl" />
                            </div>
                        )}
                    </div>
                )}

                {/* Controls */}
                <div className="p-5 flex flex-wrap gap-3 justify-center">
                    {!capturedUrl ? (
                        <>
                            {!isActive ? (
                                <Button
                                    onClick={startCamera}
                                    disabled={isLoading}
                                    className="gap-2 leaf-gradient text-white border-0 hover:opacity-90"
                                >
                                    {isLoading ? (
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <CameraIcon className="w-4 h-4" />
                                    )}
                                    {isLoading ? 'Starting…' : 'Start Camera'}
                                </Button>
                            ) : (
                                <>
                                    <Button
                                        onClick={handleCapture}
                                        disabled={isLoading || !isActive}
                                        className="gap-2 leaf-gradient text-white border-0 hover:opacity-90 px-6"
                                    >
                                        <CameraIcon className="w-4 h-4" />
                                        Capture Photo
                                    </Button>
                                    <Button
                                        variant="outline"
                                        onClick={() => switchCamera()}
                                        disabled={isLoading || !isActive}
                                        className="gap-2"
                                        title={`Switch to ${currentFacingMode === 'environment' ? 'front' : 'back'} camera`}
                                    >
                                        <SwitchCamera className="w-4 h-4" />
                                        Switch
                                    </Button>
                                    <Button
                                        variant="outline"
                                        onClick={stopCamera}
                                        disabled={isLoading}
                                        className="gap-2 text-destructive border-destructive/30 hover:bg-destructive/10"
                                    >
                                        <X className="w-4 h-4" />
                                        Stop
                                    </Button>
                                </>
                            )}
                        </>
                    ) : (
                        <>
                            <Button
                                onClick={handleAnalyze}
                                disabled={detectMutation.isPending}
                                className="gap-2 leaf-gradient text-white border-0 hover:opacity-90 px-8"
                            >
                                {detectMutation.isPending ? (
                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : (
                                    <Scan className="w-4 h-4" />
                                )}
                                {detectMutation.isPending ? 'Analyzing…' : 'Analyze Leaf'}
                            </Button>
                            <Button
                                variant="outline"
                                onClick={handleRetake}
                                disabled={detectMutation.isPending}
                                className="gap-2"
                            >
                                <RefreshCw className="w-4 h-4" />
                                Retake
                            </Button>
                        </>
                    )}
                </div>
            </div>

            {/* Tips */}
            <div className="bg-muted/50 rounded-xl p-4 text-sm text-muted-foreground">
                <p className="font-medium text-foreground mb-1">📸 Tips for best results:</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>Ensure good lighting — natural daylight works best</li>
                    <li>Hold the camera steady and close to the leaf</li>
                    <li>Make sure the leaf fills most of the frame</li>
                    <li>Avoid shadows or reflections on the leaf surface</li>
                </ul>
            </div>
        </div>
    );
}
