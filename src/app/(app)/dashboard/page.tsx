'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { grades, notifications, schedule } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Bell, Calendar, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUser } from "@/firebase";

export default function DashboardPage() {
  const { user } = useUser();
  const upcomingClasses = schedule.slice(0, 3);
  const recentGrades = grades.filter(g => g.grade !== 'In Progress').slice(0, 3);
  const recentNotifications = notifications.slice(0, 4);

  const userName = user?.displayName?.split(' ')[0] || 'Alex';

  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
      <Card className="col-span-full">
        <CardHeader>
          <CardTitle className="font-headline">Welcome back, {userName}!</CardTitle>
          <CardDescription>Here's a quick overview of your academic life.</CardDescription>
        </CardHeader>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Upcoming Classes</CardTitle>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          {upcomingClasses.length > 0 ? (
            <ul className="space-y-4">
              {upcomingClasses.map(item => (
                <li key={item.id} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 h-12 w-1.5 bg-primary rounded-full mt-1" />
                  <div>
                    <p className="font-semibold">{item.courseName}</p>
                    <p className="text-sm text-muted-foreground">{item.day}, {item.startTime} - {item.endTime}</p>
                    <p className="text-sm text-muted-foreground">{item.location}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">No upcoming classes.</p>
          )}
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Recent Grades</CardTitle>
          <GraduationCap className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
           {recentGrades.length > 0 ? (
             <ul className="space-y-3">
              {recentGrades.map(grade => (
                <li key={grade.courseCode} className="flex justify-between items-center">
                  <span className="font-medium text-sm">{grade.courseName}</span>
                  <Badge variant="secondary" className="text-md">{grade.grade}</Badge>
                </li>
              ))}
            </ul>
           ) : (
            <p className="text-sm text-muted-foreground">No recent grades to show.</p>
           )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Notifications</CardTitle>
          <Bell className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          {recentNotifications.length > 0 ? (
            <ul className="space-y-3">
              {recentNotifications.map(notif => (
                <li key={notif.id} className="flex items-start space-x-3">
                  <div className={cn("mt-1.5 h-2 w-2 flex-shrink-0 rounded-full", !notif.read ? 'bg-accent' : 'bg-muted')} />
                  <p className="text-sm text-muted-foreground">{notif.title}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">No new notifications.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
