import { Link } from '@tanstack/react-router';
import { CheckCircle2, AlertTriangle, XCircle, Leaf, RotateCcw, History } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

interface DetectionResultProps {
    imageUrl: string | null;
    disease: string;
    confidence: number;
    timestamp?: bigint;
}

const diseaseInfo: Record<string, { description: string; severity: 'healthy' | 'warning' | 'danger' }> = {
    'Healthy': {
        description: 'The tomato leaf appears healthy with no visible signs of disease. Continue regular monitoring and maintain good agricultural practices.',
        severity: 'healthy',
    },
    'Early Blight': {
        description: 'Early Blight (Alternaria solani) causes dark brown spots with concentric rings, often surrounded by yellow halos. Remove affected leaves and apply appropriate fungicide.',
        severity: 'warning',
    },
    'Late Blight': {
        description: 'Late Blight (Phytophthora infestans) causes water-soaked lesions that turn brown with white mold on the underside. Act quickly — this disease spreads rapidly.',
        severity: 'danger',
    },
    'Leaf Mold': {
        description: 'Leaf Mold (Passalora fulva) appears as yellow patches on the upper leaf surface with olive-green mold below. Improve air circulation and reduce humidity.',
        severity: 'warning',
    },
    'Bacterial Spot': {
        description: 'Bacterial Spot (Xanthomonas) causes small, dark, water-soaked spots that may have yellow halos. Use copper-based bactericides and avoid overhead irrigation.',
        severity: 'danger',
    },
};

const severityConfig = {
    healthy: {
        icon: CheckCircle2,
        badgeClass: 'badge-healthy',
        iconClass: 'text-success',
        bgClass: 'bg-success/10',
        borderClass: 'border-success/30',
        label: 'Healthy',
    },
    warning: {
        icon: AlertTriangle,
        badgeClass: 'badge-warning',
        iconClass: 'text-warning',
        bgClass: 'bg-warning/10',
        borderClass: 'border-warning/30',
        label: 'Disease Detected',
    },
    danger: {
        icon: XCircle,
        badgeClass: 'badge-disease',
        iconClass: 'text-destructive',
        bgClass: 'bg-destructive/10',
        borderClass: 'border-destructive/30',
        label: 'Disease Detected',
    },
};

export default function DetectionResult({ imageUrl, disease, confidence, timestamp }: DetectionResultProps) {
    const info = diseaseInfo[disease] ?? {
        description: 'Analysis complete. Consult an agricultural expert for further guidance.',
        severity: 'warning' as const,
    };

    const config = severityConfig[info.severity];
    const StatusIcon = config.icon;
    const confidencePct = Math.round(confidence * 100);

    const formattedTime = timestamp
        ? new Date(Number(timestamp) / 1_000_000).toLocaleString()
        : null;

    return (
        <Card className={`card-organic border-2 ${config.borderClass} animate-fade-in`}>
            <CardContent className="p-0">
                {/* Image Thumbnail */}
                {imageUrl && (
                    <div className="relative overflow-hidden rounded-t-2xl">
                        <img
                            src={imageUrl}
                            alt="Analyzed tomato leaf"
                            className="w-full object-cover max-h-64"
                        />
                        <div className={`absolute inset-0 ${config.bgClass} opacity-20`} />
                        <div className="absolute bottom-3 right-3">
                            <span className={`${config.badgeClass} text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5`}>
                                <StatusIcon className="w-3.5 h-3.5" />
                                {config.label}
                            </span>
                        </div>
                    </div>
                )}

                <div className="p-6 space-y-5">
                    {/* Status Header */}
                    <div className={`flex items-center gap-3 p-4 rounded-xl ${config.bgClass} border ${config.borderClass}`}>
                        <StatusIcon className={`w-8 h-8 flex-shrink-0 ${config.iconClass}`} />
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-0.5">
                                Detection Result
                            </p>
                            <h2 className="font-display text-2xl font-bold text-foreground">{disease}</h2>
                        </div>
                    </div>

                    {/* Confidence Score */}
                    <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                            <span className="font-medium text-foreground">Confidence Score</span>
                            <span className={`font-bold text-lg ${config.iconClass}`}>{confidencePct}%</span>
                        </div>
                        <Progress
                            value={confidencePct}
                            className="h-2.5 rounded-full"
                        />
                        <p className="text-xs text-muted-foreground">
                            {confidencePct >= 90 ? 'Very high confidence' :
                             confidencePct >= 75 ? 'High confidence' :
                             confidencePct >= 60 ? 'Moderate confidence' : 'Low confidence'} — consider expert verification
                        </p>
                    </div>

                    {/* Description */}
                    <div className="bg-muted/50 rounded-xl p-4">
                        <div className="flex items-center gap-2 mb-2">
                            <Leaf className="w-4 h-4 text-primary" />
                            <span className="font-semibold text-sm text-foreground">About this condition</span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">{info.description}</p>
                    </div>

                    {/* Timestamp */}
                    {formattedTime && (
                        <p className="text-xs text-muted-foreground text-center">
                            Analyzed on {formattedTime}
                        </p>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                        <Link to="/" className="flex-1">
                            <Button
                                variant="outline"
                                className="w-full gap-2"
                            >
                                <RotateCcw className="w-4 h-4" />
                                Analyze Another
                            </Button>
                        </Link>
                        <Link to="/history" className="flex-1">
                            <Button
                                className="w-full gap-2 leaf-gradient text-white border-0 hover:opacity-90"
                            >
                                <History className="w-4 h-4" />
                                View History
                            </Button>
                        </Link>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
