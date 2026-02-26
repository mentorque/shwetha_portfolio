import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, TrendingUp, Lightbulb } from "lucide-react";

const CaseStudies = () => {
  const caseStudies = [
    {
      title: "Inventory Lifecycle & €5K Loss Reduction",
      description: "Identified inventory mismanagement at Dunnes Stores and implemented a strict FIFO-based stock lifecycle, eliminating quarterly financial leakage and reducing operational loss by €5,000.",
      tools: ["FIFO", "Inventory Management", "Process Standardization", "Task Tracking", "Team Training"],
      keyInsight: "Structured stock lifecycle and task-tracking maintained 100% inventory accuracy during peak shifts while eliminating restocking delays and financial leakage.",
      linkedInUrl: "https://www.linkedin.com/in/shweta-bhatt"
    },
    {
      title: "Power BI Dashboards & 15% Workflow Efficiency",
      description: "At InterviewBit, engineered Power BI dashboards to monitor KPI trends across the recruitment funnel, eliminating data visibility gaps and increasing operational workflow efficiency by 15%.",
      tools: ["Power BI", "Jira", "KPI Dashboards", "PID", "RACI Matrix"],
      keyInsight: "Clear ownership via PID and RACI aligned 5 cross-functional departments and reduced operational risk while improving reporting accuracy.",
      linkedInUrl: "https://www.linkedin.com/in/shweta-bhatt"
    },
    {
      title: "CSAT +40% Through Agile Product Alignment",
      description: "Improved customer satisfaction scores by 40% by defining user interview insights into structured user stories and aligning product features with user needs. Facilitated Scrum ceremonies and maintained a centralized RAID log in Jira.",
      tools: ["Scrum", "Jira", "User Stories", "RAID Log", "Confluence", "Stakeholder Interviews"],
      keyInsight: "Translating recruiter feedback into structured requirements also decreased manual HR processing effort by 30% through internal automation.",
      linkedInUrl: "https://www.linkedin.com/in/shweta-bhatt"
    }
  ];

  return (
    <section id="case-studies" className="py-24 px-4 bg-gray-900">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">
            Case <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Studies</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Real-world impact in retail operations, recruitment operations, and agile product delivery. 
            Connect on LinkedIn for more detail.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseStudies.map((study, index) => (
            <Card key={index} className="card-gradient border-primary/20 shadow-elevated hover:shadow-lg transition-all group overflow-hidden h-full flex flex-col">
              <CardHeader className="pb-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg group-hover:scale-110 transition-transform">
                    <Lightbulb className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-gradient transition-colors">
                      {study.title}
                    </h3>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4 flex-grow flex flex-col">
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {study.description}
                </p>

                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">Tools Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {study.tools.map((tool, toolIndex) => (
                      <Badge key={toolIndex} variant="outline" className="text-xs">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex-grow">
                  <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
                    <div className="flex gap-2 mb-2">
                      <TrendingUp className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <h4 className="text-sm font-semibold text-primary">Key Insight</h4>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {study.keyInsight}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-auto">
                  <Button variant="outline" size="sm" asChild className="w-full">
                    <a href={study.linkedInUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Connect on LinkedIn
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
