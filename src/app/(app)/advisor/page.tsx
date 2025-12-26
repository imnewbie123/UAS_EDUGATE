import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AdvisorClient } from "./advisor-client";

export default function AdvisorPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-headline font-bold">AI Course Advisor</h1>
        <p className="text-muted-foreground">Get personalized recommendations and support for your academic journey.</p>
      </div>
      <Tabs defaultValue="recommendations" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="recommendations">Course Recommendations</TabsTrigger>
          <TabsTrigger value="support">Academic Support</TabsTrigger>
        </TabsList>
        <TabsContent value="recommendations">
          <AdvisorClient mode="recommendations" />
        </TabsContent>
        <TabsContent value="support">
          <AdvisorClient mode="support" />
        </TabsContent>
      </Tabs>
    </div>
  );
}
