import { useState, useRef, useCallback } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Upload as UploadIcon, ImagePlus, X, Scan, AlertCircle, FileImage } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useDetectDisease } from '@/hooks/useQueries';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/jpg'];

export default function Upload() {
    const navigate = useNavigate();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [validationError, setValidationError] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    const detectMutation = useDetectDisease();

    const handleFile = useCallback((file: File) => {
        setValidationError(null);

        if (!ACCEPTED_TYPES.includes(file.type)) {
            setValidationError('Invalid file type. Please upload a JPEG or PNG image.');
            return;
        }

        if (file.size > MAX_FILE_SIZE) {
            setValidationError('File is too large. Maximum size is 10MB.');
            return;
        }

        const url = URL.createObjectURL(file);
        setPreviewUrl((prev) => {
            if (prev) URL.revokeObjectURL(prev);
            return url;
        });
        setSelectedFile(file);
    }, []);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) handleFile(file);
        // Reset input so same file can be re-selected
        e.target.value = '';
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files?.[0];
        if (file) handleFile(file);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => setIsDragging(false);

    const handleClear = () => {
        if (previewUrl) URL.revokeObjectURL(previewUrl);
        setSelectedFile(null);
        setPreviewUrl(null);
        setValidationError(null);
    };

    const handleAnalyze = async () => {
        if (!selectedFile) return;

        const arrayBuffer = await selectedFile.arrayBuffer();
        const imageData = new Uint8Array(arrayBuffer);

        try {
            const result = await detectMutation.mutateAsync(imageData);
            navigate({
                to: '/results',
                state: {
                    result,
                    imageUrl: previewUrl,
                },
            });
        } catch (err) {
            console.error('Detection failed:', err);
        }
    };

    return (
        <div className="container mx-auto px-4 py-10 max-w-2xl">
            {/* Page Header */}
            <div className="mb-8 text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-earth/20 border-2 border-earth/30 shadow-leaf mb-4">
                    <UploadIcon className="w-7 h-7 text-earth" />
                </div>
                <h1 className="font-display text-3xl font-bold text-foreground mb-2">Upload Image</h1>
                <p className="text-muted-foreground">
                    Upload a JPEG or PNG photo of a tomato leaf to detect diseases
                </p>
            </div>

            {/* Validation Error */}
            {validationError && (
                <Alert variant="destructive" className="mb-6">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{validationError}</AlertDescription>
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

            {/* Upload Area */}
            <div className="bg-card rounded-2xl border border-border shadow-leaf overflow-hidden mb-6">
                {previewUrl ? (
                    /* Image Preview */
                    <div className="relative">
                        <img
                            src={previewUrl}
                            alt="Selected tomato leaf"
                            className="w-full object-contain max-h-[420px] bg-black/5"
                        />
                        <button
                            onClick={handleClear}
                            className="absolute top-3 right-3 w-8 h-8 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors"
                            aria-label="Remove image"
                        >
                            <X className="w-4 h-4" />
                        </button>
                        <div className="absolute bottom-3 left-3">
                            <span className="bg-black/50 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full">
                                {selectedFile?.name}
                            </span>
                        </div>
                    </div>
                ) : (
                    /* Drop Zone */
                    <div
                        className={`p-12 flex flex-col items-center justify-center gap-4 cursor-pointer transition-all duration-200 min-h-[280px] ${
                            isDragging
                                ? 'bg-primary/5 border-2 border-dashed border-primary'
                                : 'border-2 border-dashed border-border hover:border-primary/40 hover:bg-muted/30'
                        }`}
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all ${
                            isDragging ? 'leaf-gradient scale-110' : 'bg-muted'
                        }`}>
                            <ImagePlus className={`w-8 h-8 ${isDragging ? 'text-white' : 'text-muted-foreground'}`} />
                        </div>
                        <div className="text-center">
                            <p className="font-semibold text-foreground mb-1">
                                {isDragging ? 'Drop your image here' : 'Drag & drop or click to upload'}
                            </p>
                            <p className="text-muted-foreground text-sm">
                                Supports JPEG and PNG — max 10MB
                            </p>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <FileImage className="w-3.5 h-3.5" />
                            <span>JPEG, JPG, PNG</span>
                        </div>
                    </div>
                )}

                {/* Action Buttons */}
                <div className="p-5 flex flex-wrap gap-3 justify-center border-t border-border">
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/jpeg,image/jpg,image/png"
                        onChange={handleFileChange}
                        className="hidden"
                    />

                    {!previewUrl ? (
                        <Button
                            onClick={() => fileInputRef.current?.click()}
                            className="gap-2 leaf-gradient text-white border-0 hover:opacity-90 px-8"
                        >
                            <UploadIcon className="w-4 h-4" />
                            Choose Image
                        </Button>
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
                                onClick={() => fileInputRef.current?.click()}
                                disabled={detectMutation.isPending}
                                className="gap-2"
                            >
                                <UploadIcon className="w-4 h-4" />
                                Change Image
                            </Button>
                        </>
                    )}
                </div>
            </div>

            {/* Tips */}
            <div className="bg-muted/50 rounded-xl p-4 text-sm text-muted-foreground">
                <p className="font-medium text-foreground mb-1">🌿 Tips for best results:</p>
                <ul className="list-disc list-inside space-y-1">
                    <li>Use a clear, well-lit photo of a single tomato leaf</li>
                    <li>Ensure the leaf is in focus and fills most of the frame</li>
                    <li>Avoid blurry or heavily shadowed images</li>
                    <li>Higher resolution images give more accurate results</li>
                </ul>
            </div>
        </div>
    );
}
