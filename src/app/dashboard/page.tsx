import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { CloudSun, Map, TriangleAlert, ArrowRight } from "lucide-react";

const featureCards = [
  {
    title: "Weather Forecasts",
    description: "Check detailed weather conditions for your next hike.",
    icon: CloudSun,
    link: "/dashboard/weather",
    color: "text-blue-500",
  },
  {
    title: "Interactive Maps",
    description: "Explore trails, points of interest, and elevation profiles.",
    icon: Map,
    link: "/dashboard/map",
    color: "text-green-500",
  },
  {
    title: "Emergency SOS",
    description: "Send your location and weather data to emergency contacts.",
    icon: TriangleAlert,
    link: "/dashboard/sos",
    color: "text-red-500",
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-3xl font-headline font-bold tracking-tight">Welcome, Hiker!</h2>
        <p className="text-muted-foreground">Here's your adventure overview. Ready to explore?</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featureCards.map((feature) => (
          <Card key={feature.title} className="flex flex-col transition-all hover:shadow-lg hover:-translate-y-1">
            <CardHeader>
              <div className="flex items-center gap-4">
                <feature.icon className={`size-8 ${feature.color}`} />
                <CardTitle>{feature.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col justify-between">
              <CardDescription>{feature.description}</CardDescription>
              <Button asChild variant="ghost" className="mt-4 justify-start p-0 h-auto text-accent">
                <Link href={feature.link}>
                  Go to {feature.title.split(' ')[0]} <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <Card className="bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="font-headline">Safety First!</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Always check the weather and trail conditions before you go. Inform someone of your plans. The Emergency SOS is for critical situations only. Happy hiking!
          </CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
