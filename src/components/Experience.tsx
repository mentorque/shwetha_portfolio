import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Building2, MapPin, Calendar, TrendingUp } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      company: "Dunnes Stores",
      position: "Sales Assistant",
      location: "Ireland",
      duration: "Nov 2023 – Oct 2025",
      logo: "DS",
      projects: [
        {
          title: "Retail Operations & Inventory Management",
          achievements: [
            {
              impact: "€5,000 Reduction in Operational Loss",
              description: "Eliminated quarterly financial leakage by identifying inventory mismanagement and implementing a strict FIFO-based stock lifecycle."
            },
            {
              impact: "Led & Mentored 6+ New Resources",
              description: "Resolved team productivity gaps by leading and mentoring 6+ new resources through task delegation and process training."
            },
            {
              impact: "100% Inventory Accuracy",
              description: "Standardized task-tracking to eliminate restocking delays, maintaining 100% inventory accuracy even during the busiest peak shifts."
            }
          ],
          technologies: ["FIFO", "Inventory Lifecycle", "Task Tracking", "Process Training", "Team Mentoring"]
        }
      ]
    },
    {
      company: "InterviewBit Software Services Private Limited",
      position: "Project Management Associate",
      location: "India",
      duration: "Jan 2023 – Jun 2023",
      logo: "IB",
      projects: [
        {
          title: "Recruitment & Operations",
          achievements: [
            {
              impact: "15% Increase in Operational Workflow Efficiency",
              description: "Eliminated data visibility gaps in the recruitment funnel by engineering Power BI dashboards to monitor KPI trends."
            },
            {
              impact: "Aligned 5 Cross-functional Departments",
              description: "Mitigated operational risks and clarified departmental ownership by maintaining a Project Initiation Document (PID) and a RACI matrix."
            },
            {
              impact: "Mentored 2 Interns & Delivered to Leadership",
              description: "Delivered status reports, milestones and OKRs to senior leadership, receiving positive feedback on strong presentation and interpersonal skills."
            }
          ],
          technologies: ["Power BI", "Jira", "PID", "RACI", "KPI Dashboards", "OKRs"]
        }
      ]
    },
    {
      company: "InterviewBit Software Services Private Limited",
      position: "PM Consultant",
      location: "India",
      duration: "Jan 2022 – Dec 2022",
      logo: "IB",
      projects: [
        {
          title: "Placement Program & Product Alignment",
          achievements: [
            {
              impact: "Optimized Placement Program Delivery",
              description: "Facilitated Scrum ceremonies and maintained a centralized RAID log to manage cross-functional dependencies and team velocity in Jira."
            },
            {
              impact: "30% Decrease in Manual HR Processing",
              description: "Decreased manual HR processing effort by 30% by translating recruiter feedback into structured technical requirements for internal automation tools."
            },
            {
              impact: "40% Improvement in CSAT Scores",
              description: "Improved CSAT scores by 40% by defining user interview insights into structured user stories, aligning product features with user needs."
            }
          ],
          technologies: ["Scrum", "Jira", "RAID Log", "User Stories", "Automation", "Confluence"]
        }
      ]
    },
    {
      company: "Royal Press",
      position: "Management Trainee",
      location: "India",
      duration: "Jun 2020 – Dec 2021",
      logo: "RP",
      projects: [
        {
          title: "Marketing & Business Development",
          achievements: [
            {
              impact: "6+ End-to-End Marketing Campaigns",
              description: "Delivered 6+ end-to-end marketing campaigns on time and within budget, meeting 100% of client delivery deadlines."
            },
            {
              impact: "40% Revenue Growth & 8 New Clients",
              description: "Expanded annual revenue by 40% and company portfolio by onboarding 8 new clients through the 'Client Connect' initiative."
            }
          ],
          technologies: ["Campaign Management", "Client Onboarding", "Budget Delivery", "Stakeholder Management"]
        }
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 px-4 bg-gray-900">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">
            Work <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Experience</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            3+ years delivering cross-functional projects in IT, EdTech, Retail, and HR—with measurable impact on efficiency, CSAT, and operational loss.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="card-gradient border-primary/20 shadow-elevated hover:shadow-lg transition-all">
              <CardHeader className="pb-4">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center text-2xl font-bold text-background shadow-lg">
                      {exp.logo}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">{exp.position}</h3>
                      <div className="flex items-center gap-2 text-primary font-semibold text-lg">
                        <Building2 className="w-4 h-4" />
                        {exp.company}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col lg:items-end gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {exp.duration}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      {exp.location}
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-8">
                {exp.projects.map((project, projectIndex) => (
                  <div key={projectIndex} className="space-y-6">
                    <h4 className="text-xl font-semibold text-primary">{project.title}</h4>
                    
                    <div className="relative">
                      <div className="hidden md:block space-y-4">
                        {project.achievements.map((achievement, achIndex) => (
                          <div key={achIndex} className="flex gap-4 p-4 bg-background/50 rounded-lg border border-primary/10">
                            <div className="flex-shrink-0 mt-1">
                              <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                                <TrendingUp className="w-4 h-4 text-primary" />
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="text-primary font-semibold text-lg">
                                {achievement.impact}
                              </div>
                              <p className="text-muted-foreground leading-relaxed">
                                {achievement.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="md:hidden">
                        <Carousel
                          opts={{
                            align: "start",
                            loop: true,
                          }}
                          className="w-full"
                        >
                          <CarouselContent className="-ml-2">
                            {project.achievements.map((achievement, achIndex) => (
                              <CarouselItem key={achIndex} className="pl-2 basis-full">
                                <div className="flex gap-4 p-4 bg-background/50 rounded-lg border border-primary/10">
                                  <div className="flex-shrink-0 mt-1">
                                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                                      <TrendingUp className="w-4 h-4 text-primary" />
                                    </div>
                                  </div>
                                  <div className="space-y-2">
                                    <div className="text-primary font-semibold text-lg">
                                      {achievement.impact}
                                    </div>
                                    <p className="text-muted-foreground leading-relaxed">
                                      {achievement.description}
                                    </p>
                                  </div>
                                </div>
                              </CarouselItem>
                            ))}
                          </CarouselContent>
                          <CarouselPrevious className="left-2" />
                          <CarouselNext className="right-2" />
                        </Carousel>
                        <div className="flex justify-center gap-2 mt-4">
                          {project.achievements.map((_, achIndex) => (
                            <div
                              key={achIndex}
                              className="w-2 h-2 rounded-full bg-muted-foreground/30"
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border">
                      <h4 className="text-sm font-semibold text-muted-foreground mb-3">Technologies & Methods Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, techIndex) => (
                          <Badge key={techIndex} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
