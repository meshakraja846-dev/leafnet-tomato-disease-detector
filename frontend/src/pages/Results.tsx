import { useEffect } from 'react';
import { useRouterState, Link, useRouter } from '@tanstack/react-router';
import { ArrowLeft, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';
import DetectionResult from '@/components/DetectionResult';

export default function Results() {
    const routerState = useRouterState();
    const router = useRouter();
    const locationState = routerState.location.state;

    const result = locationState?.result;
    const imageUrl = locationState?.imageUrl ?? null;

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, []);

    if (!result) {
        return (
            <div className="container mx-auto px-4 py-20 max-w-lg text-center">
                <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-6">
                    <Leaf className="w-8 h-8 text-muted-foreground" />
                </div>
                <h1 className="font-display text-2xl font-bold text-foreground mb-3">No Results Yet</h1>
                <p className="text-muted-foreground mb-8">
                    You haven't analyzed any leaf yet. Use the camera or upload an image to get started.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Link to="/camera">
                        <Button className="gap-2 leaf-gradient text-white border-0 hover:opacity-90">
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
        );
    }

    return (
        <div className="container mx-auto px-4 py-10 max-w-2xl">
            {/* Back Button */}
            <div className="mb-6">
                <Button
                    variant="ghost"
                    onClick={() => router.history.back()}
                    className="gap-2 text-muted-foreground hover:text-foreground -ml-2"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                </Button>
            </div>

            {/* Page Header */}
            <div className="mb-8 text-center">
                <h1 className="font-display text-3xl font-bold text-foreground mb-2">Analysis Results</h1>
                <p className="text-muted-foreground">
                    Here are the disease detection results for your tomato leaf
                </p>
            </div>

            <DetectionResult
                imageUrl={imageUrl}
                disease={result.disease}
                confidence={result.confidence}
                timestamp={result.timestamp}
            />
        </div>
    );
}
