import { Card, CardContent } from "@/components/ui/card";
import { schedule } from "@/lib/data";

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] as const;

export default function SchedulePage() {

  const formatTime = (time: string) => {
    const [hour, minute] = time.split(':');
    const h = parseInt(hour, 10);
    const suffix = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12}:${minute} ${suffix}`;
  };

  return (
    <div>
      <h1 className="text-3xl font-headline font-bold mb-6">My Weekly Schedule</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {days.map(day => (
          <div key={day}>
            <h2 className="text-lg font-headline font-semibold text-center mb-4">{day}</h2>
            <div className="space-y-4">
              {schedule
                .filter(event => event.day === day)
                .sort((a, b) => a.startTime.localeCompare(b.startTime))
                .map(event => (
                  <Card key={event.id} className="bg-card hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex">
                        <div className="w-1.5 bg-primary mr-3 rounded-full"/>
                        <div>
                          <p className="font-semibold text-sm">{event.courseName}</p>
                          <p className="text-xs text-muted-foreground">{event.courseCode}</p>
                          <p className="text-xs text-muted-foreground mt-2">
                            {formatTime(event.startTime)} - {formatTime(event.endTime)}
                          </p>
                          <p className="text-xs text-muted-foreground">{event.location}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                {schedule.filter(event => event.day === day).length === 0 && (
                  <div className="text-center text-sm text-muted-foreground p-4 border-2 border-dashed rounded-lg h-24 flex items-center justify-center">
                    No classes scheduled.
                  </div>
                )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
