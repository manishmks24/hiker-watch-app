import { InteractiveMap } from "@/components/interactive-map";

export default function MapPage() {
    return (
        <div>
            <div className="mb-6">
                <h2 className="text-3xl font-headline font-bold tracking-tight">Interactive Trail Map</h2>
                <p className="text-muted-foreground">Explore trails, points of interest, and plan your hike.</p>
            </div>
            <InteractiveMap />
        </div>
    );
}
