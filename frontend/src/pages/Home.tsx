import { Link } from '@tanstack/react-router';
import { Camera, Upload, Leaf, Shield, Zap, BookOpen } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const features = [
    {
        icon: Zap,
        title: 'Instant Analysis',
        description: 'Get disease detection results in seconds using advanced image processing.',
    },
    {
        icon: Shield,
        title: 'Multiple Diseases',
        description: 'Detects Early Blight, Late Blight, Leaf Mold, Bacterial Spot, and more.',
    },
    {
        icon: BookOpen,
        title: 'Detection History',
        description: 'Track all your past analyses with timestamps and confidence scores.',
    },
];

const diseases = [
    { name: 'Early Blight', color: 'badge-warning', desc: 'Dark spots with concentric rings' },
    { name: 'Late Blight', color: 'badge-disease', desc: 'Water-soaked lesions, white mold' },
    { name: 'Leaf Mold', color: 'badge-warning', desc: 'Yellow patches, olive-green mold' },
    { name: 'Bacterial Spot', color: 'badge-disease', desc: 'Small dark water-soaked spots' },
    { name: 'Healthy', color: 'badge-healthy', desc: 'No disease detected' },
];

export default function Home() {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section
                className="relative min-h-[520px] flex items-center justify-center overflow-hidden"
                style={{
                    backgroundImage: 'url(/assets/generated/hero-bg.dim_1440x600.png)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                {/* Overlay */}
                <div className="absolute inset-0 hero-overlay" />

                <div className="relative z-10 container mx-auto px-4 py-20 text-center">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
                        <Leaf className="w-4 h-4 text-green-300" />
                        <span className="text-white/90 text-sm font-medium">YOLO LeafNet Technology</span>
                    </div>

                    <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4 leading-tight drop-shadow-lg">
                        Tomato Leaf<br />
                        <span className="text-green-300">Disease Detector</span>
                    </h1>

                    <p className="text-white/85 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                        Instantly detect tomato leaf diseases using AI-powered image analysis.
                        Capture a live photo or upload an image to get accurate results.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/camera">
                            <Button
                                size="lg"
                                className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground shadow-leaf-lg gap-2 px-8 py-6 text-base font-semibold rounded-xl"
                            >
                                <Camera className="w-5 h-5" />
                                Open Camera
                            </Button>
                        </Link>
                        <Link to="/upload">
                            <Button
                                size="lg"
                                variant="outline"
                                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border-white/30 hover:border-white/50 backdrop-blur-sm gap-2 px-8 py-6 text-base font-semibold rounded-xl"
                            >
                                <Upload className="w-5 h-5" />
                                Upload Image
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Input Mode Cards */}
            <section className="container mx-auto px-4 py-16">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center text-foreground mb-3">
                    Choose Your Input Method
                </h2>
                <p className="text-muted-foreground text-center mb-10 max-w-xl mx-auto">
                    Two easy ways to analyze your tomato leaves for disease detection
                </p>

                <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                    {/* Camera Card */}
                    <Link to="/camera" className="group">
                        <Card className="card-organic border-border hover:border-primary/40 transition-all duration-300 hover:shadow-leaf-lg cursor-pointer h-full">
                            <CardContent className="p-8 flex flex-col items-center text-center gap-4">
                                <div className="w-16 h-16 rounded-2xl leaf-gradient flex items-center justify-center shadow-leaf group-hover:scale-110 transition-transform duration-300">
                                    <Camera className="w-8 h-8 text-white" />
                                </div>
                                <div>
                                    <h3 className="font-display text-xl font-bold text-foreground mb-2">Live Camera</h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        Use your device camera to capture a real-time photo of the tomato leaf for instant analysis.
                                    </p>
                                </div>
                                <div className="mt-auto pt-2">
                                    <span className="inline-flex items-center gap-1.5 text-primary text-sm font-semibold group-hover:gap-2.5 transition-all">
                                        Open Camera →
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    </Link>

                    {/* Upload Card */}
                    <Link to="/upload" className="group">
                        <Card className="card-organic border-border hover:border-primary/40 transition-all duration-300 hover:shadow-leaf-lg cursor-pointer h-full">
                            <CardContent className="p-8 flex flex-col items-center text-center gap-4">
                                <div className="w-16 h-16 rounded-2xl bg-earth/20 border-2 border-earth/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <Upload className="w-8 h-8 text-earth" />
                                </div>
                                <div>
                                    <h3 className="font-display text-xl font-bold text-foreground mb-2">Upload Image</h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        Upload an existing JPEG or PNG photo of a tomato leaf from your device for disease analysis.
                                    </p>
                                </div>
                                <div className="mt-auto pt-2">
                                    <span className="inline-flex items-center gap-1.5 text-earth text-sm font-semibold group-hover:gap-2.5 transition-all">
                                        Upload Image →
                                    </span>
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                </div>
            </section>

            {/* Features */}
            <section className="bg-muted/40 py-16">
                <div className="container mx-auto px-4">
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-center text-foreground mb-10">
                        Why LeafNet?
                    </h2>
                    <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        {features.map(({ icon: Icon, title, description }) => (
                            <div key={title} className="flex flex-col items-center text-center gap-3 p-6">
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                    <Icon className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="font-semibold text-foreground">{title}</h3>
                                <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Detectable Diseases */}
            <section className="container mx-auto px-4 py-16">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-center text-foreground mb-3">
                    Detectable Conditions
                </h2>
                <p className="text-muted-foreground text-center mb-10 max-w-xl mx-auto">
                    LeafNet can identify the following tomato leaf conditions
                </p>
                <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
                    {diseases.map(({ name, color, desc }) => (
                        <div
                            key={name}
                            className={`${color} px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 cursor-default`}
                            title={desc}
                        >
                            <Leaf className="w-3.5 h-3.5" />
                            {name}
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
