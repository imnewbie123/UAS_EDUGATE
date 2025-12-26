import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { grades } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function GradesPage() {
  const calculateGPA = () => {
    const gradePoints: { [key: string]: number } = { A: 4.0, B: 3.0, C: 2.0, D: 1.0, F: 0.0 };
    let totalPoints = 0;
    let totalCredits = 0;

    grades.forEach(grade => {
      if (grade.grade !== 'In Progress') {
        totalPoints += gradePoints[grade.grade] * grade.credits;
        totalCredits += grade.credits;
      }
    });

    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : 'N/A';
  };

  return (
    <div className="grid gap-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-headline font-bold">My Grades</h1>
          <p className="text-muted-foreground">A summary of your academic performance.</p>
        </div>
        <Card className="w-fit">
          <CardHeader className="p-4">
            <CardDescription>Cumulative GPA</CardDescription>
            <CardTitle className="text-3xl font-headline">{calculateGPA()}</CardTitle>
          </CardHeader>
        </Card>
      </div>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[40%]">Course</TableHead>
                <TableHead>Semester</TableHead>
                <TableHead className="text-center">Credits</TableHead>
                <TableHead className="text-right">Grade</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {grades.map((grade) => (
                <TableRow key={grade.courseCode}>
                  <TableCell className="font-medium">{grade.courseName}</TableCell>
                  <TableCell className="text-muted-foreground">{grade.semester}</TableCell>
                  <TableCell className="text-center text-muted-foreground">{grade.credits}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant={grade.grade === "In Progress" ? "outline" : "default"}>
                      {grade.grade}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
