import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { TrendingUp, Award, Target, Zap } from "lucide-react";

const KeyAchievements = () => {
  const achievements = [
    {
      title: "€5,000 Reduction in Operational Loss",
      description: "Eliminated quarterly financial leakage at Dunnes Stores by identifying inventory mismanagement and implementing a strict FIFO-based stock lifecycle.",
      icon: <TrendingUp className="w-8 h-8" />,
      company: "Dunnes Stores",
      category: "Operations",
      gradient: "from-blue-500 to-cyan-500",
      metrics: ["€5K Loss Reduction", "FIFO", "100% Inventory Accuracy"]
    },
    {
      title: "40% Improvement in CSAT Scores",
      description: "Improved customer satisfaction by 40% at InterviewBit by defining user interview insights into structured user stories and aligning product features with user needs.",
      icon: <Award className="w-8 h-8" />,
      company: "InterviewBit",
      category: "Product & Agile",
      gradient: "from-green-500 to-emerald-500",
      metrics: ["40% CSAT", "User Stories", "Scrum"]
    },
    {
      title: "15% Increase in Workflow Efficiency",
      description: "Eliminated data visibility gaps in the recruitment funnel by engineering Power BI dashboards to monitor KPI trends at InterviewBit.",
      icon: <Target className="w-8 h-8" />,
      company: "InterviewBit",
      category: "Analytics & Governance",
      gradient: "from-purple-500 to-pink-500",
      metrics: ["15% Efficiency", "Power BI", "PID & RACI"]
    },
    {
      title: "30% Decrease in Manual HR Processing",
      description: "Translated recruiter feedback into structured technical requirements for internal automation tools at InterviewBit, reducing manual HR processing effort by 30%.",
      icon: <Zap className="w-8 h-8" />,
      company: "InterviewBit",
      category: "Process Automation",
      gradient: "from-orange-500 to-red-500",
      metrics: ["30% Reduction", "Automation", "Requirements"]
    },
    {
      title: "40% Revenue Growth & 8 New Clients",
      description: "Expanded annual revenue by 40% and company portfolio at Royal Press by onboarding 8 new clients through the 'Client Connect' initiative.",
      icon: <Award className="w-8 h-8" />,
      company: "Royal Press",
      category: "Business Development",
      gradient: "from-indigo-500 to-purple-500",
      metrics: ["40% Revenue", "8 New Clients", "Client Connect"]
    },
    {
      title: "6+ Campaigns Delivered On Time",
      description: "Delivered 6+ end-to-end marketing campaigns on time and within budget at Royal Press, meeting 100% of client delivery deadlines.",
      icon: <Target className="w-8 h-8" />,
      company: "Royal Press",
      category: "Delivery",
      gradient: "from-pink-500 to-rose-500",
      metrics: ["100% Deadlines", "On Budget", "Campaign Delivery"]
    }
  ];

  const getGradientClasses = (gradient: string) => {
    return `bg-gradient-to-br ${gradient}`;
  };

  return (
    <section id="achievements" className="py-24 px-4 bg-gray-900">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">
            Key <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Achievements</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Measurable impact in operations, product alignment, workflow efficiency, and business development across retail, EdTech, and marketing.
          </p>
        </div>

        <div className="relative">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {achievements.map((achievement, index) => (
                <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <Card className="card-gradient border-primary/20 shadow-elevated hover:shadow-lg transition-all group overflow-hidden h-full">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div className={`p-3 rounded-xl ${getGradientClasses(achievement.gradient)} text-white shadow-lg group-hover:scale-110 transition-transform`}>
                          {achievement.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                            <Badge variant="secondary" className="text-xs">
                              {achievement.category}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {achievement.company}
                            </Badge>
                          </div>
                          <h3 className="text-xl font-bold text-foreground group-hover:text-gradient transition-colors">
                            {achievement.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-muted-foreground leading-relaxed mb-4">
                        {achievement.description}
                      </p>

                      <div className="space-y-2">
                        <h4 className="text-sm font-semibold text-foreground">Key Metrics</h4>
                        <div className="flex flex-wrap gap-2">
                          {achievement.metrics.map((metric, metricIndex) => (
                            <Badge key={metricIndex} variant="outline" className="text-xs">
                              {metric}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2 md:left-4" />
            <CarouselNext className="right-2 md:right-4" />
          </Carousel>
          
          <div className="flex justify-center gap-2 mt-6 md:hidden">
            {achievements.map((_, index) => (
              <div
                key={index}
                className="w-2 h-2 rounded-full bg-muted-foreground/30"
              />
            ))}
          </div>
        </div>

        <div className="mt-16">
          <Card className="card-gradient border-primary/20 shadow-elevated">
            <CardContent className="p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">3+ Years</div>
                  <div className="text-sm text-muted-foreground">Experience</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent mb-2">40%</div>
                  <div className="text-sm text-muted-foreground">CSAT Improvement</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">€5K</div>
                  <div className="text-sm text-muted-foreground">Loss Reduced</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent mb-2">30%</div>
                  <div className="text-sm text-muted-foreground">Efficiency Gains</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default KeyAchievements;
