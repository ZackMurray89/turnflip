"use client";

import { Gamepad2, Trophy, Users } from "lucide-react";
import { toast } from "sonner";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export function DesignSystemPreview() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Buttons</CardTitle>
          <CardDescription>Application actions and controls.</CardDescription>
        </CardHeader>

        <CardContent className="flex flex-wrap gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button disabled>Disabled</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Badges</CardTitle>
          <CardDescription>Categories, labels, and statuses.</CardDescription>
        </CardHeader>

        <CardContent className="flex flex-wrap gap-3">
          <Badge>Multiplayer</Badge>
          <Badge variant="secondary">Single player</Badge>
          <Badge variant="outline">Coming soon</Badge>
          <Badge variant="destructive">Offline</Badge>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Form controls</CardTitle>
          <CardDescription>Inputs and accessible labels.</CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="preview-username">Username</Label>
            <Input id="preview-username" placeholder="Enter your username" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="preview-email">Email</Label>
            <Input id="preview-email" type="email" placeholder="player@example.com" />
          </div>

          <Button className="w-full">Continue</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Feedback for application events.</CardDescription>
        </CardHeader>

        <CardContent className="flex flex-wrap gap-3">
          <Button onClick={() => toast.success("Game saved successfully.")}>Success</Button>

          <Button variant="secondary" onClick={() => toast.info("A friend is now online.")}>
            Information
          </Button>

          <Button variant="outline" onClick={() => toast.warning("Connection is unstable.")}>
            Warning
          </Button>

          <Button variant="destructive" onClick={() => toast.error("Unable to join the game.")}>
            Error
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Player identity</CardTitle>
          <CardDescription>Avatars and player information.</CardDescription>
        </CardHeader>

        <CardContent className="flex items-center gap-4">
          <Avatar className="size-12">
            <AvatarFallback>TF</AvatarFallback>
          </Avatar>

          <div>
            <p className="font-medium">TurnFlip Player</p>
            <p className="text-sm text-muted-foreground">Member since 2026</p>
          </div>

          <Badge className="ml-auto">Online</Badge>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Overlays</CardTitle>
          <CardDescription>Dialogs and contextual information.</CardDescription>
        </CardHeader>

        <CardContent className="flex items-center gap-3">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Open dialog</Button>
            </DialogTrigger>

            <DialogContent>
              <DialogHeader>
                <DialogTitle>Ready to play?</DialogTitle>
                <DialogDescription>
                  This is a preview of TurnFlip&apos;s dialog component.
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Achievements">
                <Trophy className="size-4" />
              </Button>
            </TooltipTrigger>

            <TooltipContent>Achievements</TooltipContent>
          </Tooltip>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Loading states</CardTitle>
          <CardDescription>Placeholder content during loading.</CardDescription>
        </CardHeader>

        <CardContent className="flex items-center gap-4">
          <Skeleton className="size-12 rounded-full" />

          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Player statistics</CardTitle>
          <CardDescription>Numerical data and iconography.</CardDescription>
        </CardHeader>

        <CardContent className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <Gamepad2 className="size-5 text-primary" />
            <p className="font-mono text-2xl font-bold">128</p>
            <p className="text-xs text-muted-foreground">Games played</p>
          </div>

          <div className="space-y-2">
            <Trophy className="size-5 text-primary" />
            <p className="font-mono text-2xl font-bold">86</p>
            <p className="text-xs text-muted-foreground">Wins</p>
          </div>

          <div className="space-y-2">
            <Users className="size-5 text-primary" />
            <p className="font-mono text-2xl font-bold">24</p>
            <p className="text-xs text-muted-foreground">Friends</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
