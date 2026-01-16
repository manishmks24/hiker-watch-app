"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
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
import { useToast } from '@/hooks/use-toast';
import { sendEmergencySosWithWeatherSummary } from '@/ai/flows/emergency-sos-weather-summary';
import { Loader, MessageSquareWarning, Send } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

type Location = {
  latitude: number;
  longitude: number;
};

export function SosComponent() {
  const [location, setLocation] = useState<Location | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const getLocation = () => {
    if (!navigator.geolocation) {
      toast({
        variant: 'destructive',
        title: 'Geolocation Not Supported',
        description: 'Your browser does not support geolocation.',
      });
      return;
    }

    setIsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setIsLoading(false);
        toast({
            title: "Location Acquired",
            description: "Your coordinates have been successfully acquired.",
        })
      },
      () => {
        toast({
          variant: 'destructive',
          title: 'Unable to Retrieve Location',
          description: 'Please ensure location services are enabled.',
        });
        setIsLoading(false);
      }
    );
  };

  const handleSendSos = async () => {
    if (!location) {
      toast({
        variant: 'destructive',
        title: 'Location Not Available',
        description: 'Please acquire your location before sending an SOS.',
      });
      return;
    }

    setIsLoading(true);
    try {
      const result = await sendEmergencySosWithWeatherSummary({
        ...location,
        emergencyContacts: ['+15551234567', '+15557654321'], // Placeholder contacts
      });

      if (result.messageSent) {
        toast({
          title: 'SOS Sent Successfully',
          description: result.messageDetails,
        });
      } else {
        throw new Error(result.messageDetails);
      }
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'SOS Failed',
        description: error.message || 'An unknown error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto border-destructive bg-destructive/5">
        <CardHeader className="text-center">
            <div className="mx-auto bg-destructive/10 p-3 rounded-full w-fit">
                <MessageSquareWarning className="size-10 text-destructive" />
            </div>
            <CardTitle className="text-3xl font-headline text-destructive">Emergency SOS</CardTitle>
            <CardDescription className="text-destructive/80">
                This feature will send your current location and weather conditions to your emergency contacts. Use only in a real emergency.
            </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
            <div className="text-center p-4 bg-card rounded-lg w-full">
                <p className="font-semibold">Your Location:</p>
                {isLoading && !location && <p className="text-muted-foreground">Acquiring location...</p>}
                {location ? (
                    <p className="font-mono text-primary">{`${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}`}</p>
                ) : (
                    !isLoading && <p className="text-muted-foreground">Not acquired yet</p>
                )}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full">
                <Button onClick={getLocation} disabled={isLoading} className="w-full">
                    {isLoading ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : null}
                    {location ? 'Refresh Location' : '1. Acquire Location'}
                </Button>

                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button variant="destructive" disabled={!location || isLoading} className="w-full">
                            {isLoading ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                            2. Send SOS
                        </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Confirm Emergency SOS</AlertDialogTitle>
                            <AlertDialogDescription>
                                Are you sure you want to send an emergency SOS? This action is irreversible and will notify your emergency contacts with your current location.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={handleSendSos} className="bg-destructive hover:bg-destructive/90">
                                Yes, Send SOS
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </div>
        </CardContent>
    </Card>
  );
}
