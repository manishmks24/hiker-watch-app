"use client";

import { APIProvider, Map, AdvancedMarker, useMap } from "@vis.gl/react-google-maps";
import { trails, pointsOfInterest } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Mountain } from "lucide-react";
import { useEffect } from "react";

const Polyline = (props: google.maps.PolylineOptions) => {
  const map = useMap();

  useEffect(() => {
    if (!map) return;

    const polyline = new google.maps.Polyline(props);
    polyline.setMap(map);

    return () => {
      polyline.setMap(null);
    };
  }, [map, props]);

  return null;
};

export function InteractiveMap() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const position = { lat: 46.7866, lng: -121.7359 };

  if (!apiKey) {
    return (
      <Card className="h-full flex items-center justify-center">
        <CardContent className="text-center">
          <p className="text-lg font-semibold">Map not available</p>
          <p className="text-muted-foreground">Google Maps API Key is missing.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full min-h-[70vh]">
      <div className="lg:col-span-2 h-[50vh] lg:h-full rounded-lg overflow-hidden shadow-lg">
        <APIProvider apiKey={apiKey}>
          <Map
            defaultCenter={position}
            defaultZoom={13}
            mapId="hiker-watch-map"
            gestureHandling={'greedy'}
            disableDefaultUI={true}
          >
            {trails.map((trail) => (
              <Polyline key={trail.id} path={trail.path} strokeColor={trail.color} strokeOpacity={0.8} strokeWeight={4} />
            ))}
            {pointsOfInterest.map((poi) => (
                <AdvancedMarker key={poi.name} position={poi}>
                  <div className="p-1 bg-white rounded-full shadow">
                    <Mountain className="text-primary size-5" />
                  </div>
                </AdvancedMarker>
            ))}
          </Map>
        </APIProvider>
      </div>

      <div className="lg:col-span-1">
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Trail Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {trails.map((trail) => (
              <div key={trail.id} className="p-3 rounded-md border" style={{ borderLeftColor: trail.color, borderLeftWidth: '4px'}}>
                <h3 className="font-semibold">{trail.name}</h3>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                  <Badge variant={trail.difficulty === 'Hard' ? 'destructive' : 'secondary'}>{trail.difficulty}</Badge>
                  <span>{trail.length}</span>
                  <span>{trail.elevation} gain</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
