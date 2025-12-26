import { Bell } from "lucide-react";
import { notifications } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from '@/lib/utils';

export default function NotificationsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Notifications</CardTitle>
        <CardDescription>
          All your academic updates and announcements.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {notifications.map((notification) => (
            <li
              key={notification.id}
              className={cn(
                "flex items-start space-x-4 p-4 rounded-lg border",
                !notification.read && "bg-accent/10"
              )}
            >
              <div className="mt-1 flex-shrink-0">
                <div className={cn("h-8 w-8 rounded-full flex items-center justify-center", !notification.read ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground")}>
                  <Bell className="h-4 w-4" />
                </div>
              </div>
              <div className="flex-grow">
                <p className={cn("font-medium", !notification.read && "text-foreground")}>
                  {notification.title}
                </p>
                <p className="text-sm text-muted-foreground">{new Date(notification.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
