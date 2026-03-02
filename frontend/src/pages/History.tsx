import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { History as HistoryIcon, Trash2, Leaf, CheckCircle2, AlertTriangle, XCircle, Camera, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useDetectionHistory, useClearHistory } from '@/hooks/useQueries';
import type { DetectionRecord } from '../backend';

function getDiseaseStyle(disease: string): { badgeClass: string; icon: typeof CheckCircle2 } {
    if (disease === 'Healthy') {
        return { badgeClass: 'badge-healthy', icon: CheckCircle2 };
    }
    if (disease === 'Early Blight' || disease === 'Leaf Mold') {
        return { badgeClass: 'badge-warning', icon: AlertTriangle };
    }
    return { badgeClass: 'badge-disease', icon: XCircle };
}

function formatTimestamp(ts: bigint): string {
    const ms = Number(ts) / 1_000_000;
    return new Date(ms).toLocaleString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
}

function HistoryRow({ record, index }: { record: DetectionRecord; index: number }) {
    const { badgeClass, icon: Icon } = getDiseaseStyle(record.disease);
    const confidencePct = Math.round(record.confidence * 100);

    return (
        <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-muted/40 transition-colors border border-transparent hover:border-border animate-fade-in">
            {/* Index */}
            <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-semibold text-muted-foreground">{index + 1}</span>
            </div>

            {/* Disease Badge */}
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                    <span className={`${badgeClass} text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 w-fit`}>
                        <Icon className="w-3 h-3" />
                        {record.disease}
                    </span>
                </div>
                <p className="text-xs text-muted-foreground truncate">
                    {formatTimestamp(record.timestamp)}
                </p>
            </div>

            {/* Confidence */}
            <div className="text-right flex-shrink-0">
                <p className="font-bold text-foreground text-sm">{confidencePct}%</p>
                <p className="text-xs text-muted-foreground">confidence</p>
            </div>
        </div>
    );
}

export default function History() {
    const { data: history, isLoading, isError } = useDetectionHistory();
    const clearMutation = useClearHistory();

    const handleClear = async () => {
        await clearMutation.mutateAsync();
    };

    return (
        <div className="container mx-auto px-4 py-10 max-w-2xl">
            {/* Page Header */}
            <div className="mb-8 text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 border-2 border-primary/20 shadow-leaf mb-4">
                    <HistoryIcon className="w-7 h-7 text-primary" />
                </div>
                <h1 className="font-display text-3xl font-bold text-foreground mb-2">Detection History</h1>
                <p className="text-muted-foreground">
                    Your last {history?.length ?? 0} tomato leaf analyses
                </p>
            </div>

            {/* Error */}
            {isError && (
                <Alert variant="destructive" className="mb-6">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>Failed to load detection history. Please try again.</AlertDescription>
                </Alert>
            )}

            {/* Clear Error */}
            {clearMutation.isError && (
                <Alert variant="destructive" className="mb-6">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>Failed to clear history. Please try again.</AlertDescription>
                </Alert>
            )}

            <Card className="card-organic border-border shadow-leaf">
                <CardHeader className="flex flex-row items-center justify-between pb-4">
                    <CardTitle className="font-display text-lg font-bold text-foreground flex items-center gap-2">
                        <Leaf className="w-5 h-5 text-primary" />
                        Analysis Records
                    </CardTitle>

                    {history && history.length > 0 && (
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="gap-2 text-destructive border-destructive/30 hover:bg-destructive/10"
                                    disabled={clearMutation.isPending}
                                >
                                    {clearMutation.isPending ? (
                                        <div className="w-3.5 h-3.5 border-2 border-destructive/30 border-t-destructive rounded-full animate-spin" />
                                    ) : (
                                        <Trash2 className="w-3.5 h-3.5" />
                                    )}
                                    Clear All
                                </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Clear Detection History?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This will permanently delete all {history.length} detection records. This action cannot be undone.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction
                                        onClick={handleClear}
                                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                    >
                                        Clear History
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    )}
                </CardHeader>

                <CardContent className="pt-0">
                    {isLoading ? (
                        /* Loading Skeletons */
                        <div className="space-y-3">
                            {Array.from({ length: 5 }).map((_, i) => (
                                <div key={i} className="flex items-center gap-4 p-4">
                                    <Skeleton className="w-7 h-7 rounded-full" />
                                    <div className="flex-1 space-y-2">
                                        <Skeleton className="h-5 w-28 rounded-full" />
                                        <Skeleton className="h-3 w-40" />
                                    </div>
                                    <div className="space-y-1 text-right">
                                        <Skeleton className="h-5 w-10 ml-auto" />
                                        <Skeleton className="h-3 w-16 ml-auto" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : history && history.length > 0 ? (
                        /* History List */
                        <div className="divide-y divide-border/50">
                            {history.map((record, index) => (
                                <HistoryRow
                                    key={`${record.timestamp}-${index}`}
                                    record={record}
                                    index={index}
                                />
                            ))}
                        </div>
                    ) : (
                        /* Empty State */
                        <div className="py-16 flex flex-col items-center gap-4 text-center">
                            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center">
                                <Camera className="w-8 h-8 text-muted-foreground" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-foreground mb-1">No analyses yet</h3>
                                <p className="text-muted-foreground text-sm max-w-xs">
                                    Your detection history will appear here after you analyze your first tomato leaf.
                                </p>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-3 mt-2">
                                <Link to="/camera">
                                    <Button className="gap-2 leaf-gradient text-white border-0 hover:opacity-90">
                                        <Camera className="w-4 h-4" />
                                        Open Camera
                                    </Button>
                                </Link>
                                <Link to="/upload">
                                    <Button variant="outline" className="gap-2">
                                        Upload Image
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Stats Summary */}
            {history && history.length > 0 && (
                <div className="mt-6 grid grid-cols-3 gap-4">
                    <div className="bg-card rounded-xl border border-border p-4 text-center shadow-xs">
                        <p className="font-bold text-2xl text-foreground">{history.length}</p>
                        <p className="text-xs text-muted-foreground mt-1">Total Analyses</p>
                    </div>
                    <div className="bg-card rounded-xl border border-border p-4 text-center shadow-xs">
                        <p className="font-bold text-2xl text-success">
                            {history.filter(r => r.disease === 'Healthy').length}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">Healthy</p>
                    </div>
                    <div className="bg-card rounded-xl border border-border p-4 text-center shadow-xs">
                        <p className="font-bold text-2xl text-destructive">
                            {history.filter(r => r.disease !== 'Healthy').length}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">Diseased</p>
                    </div>
                </div>
            )}
        </div>
    );
}
