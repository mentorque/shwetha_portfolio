import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Zap, Leaf } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Sunflower Recycling – Integrated Business Plan",
      description: "Secured government grants and workforce expansion opportunities by identifying partnership prospects and delivering an integrated business plan, B2B marketing framework, and social media strategy using Trello and Canva.",
      icon: <Leaf className="w-8 h-8" />,
      achievements: [
        {
          metric: "Government Grants & Partnerships",
          description: "Identified partnership prospects and delivered an integrated business plan to secure government grants and workforce expansion opportunities."
        },
        {
          metric: "B2B Marketing & Social Media Strategy",
          description: "Delivered B2B marketing framework and social media strategy using Trello and Canva for structured execution."
        }
      ],
      technologies: ["Trello", "Canva", "Business Planning", "B2B Marketing", "Stakeholder Mapping"],
      category: "Academic Project",
      gradient: "from-green-500 to-emerald-500",
      period: "Jan 2024 – April 2024",
      location: "Ireland"
    }
  ];

  const getGradientClasses = (gradient: string) => {
    return `bg-gradient-to-br ${gradient}`;
  };

  return (
    <section id="projects" className="py-24 px-4 bg-gray-800">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">
            Academic <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Project</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Delivered as part of M.Sc. in Project Management—combining business planning, partnership development, and execution tools.
          </p>
        </div>

        <div className="relative">
          <div className="grid md:grid-cols-1 max-w-3xl mx-auto gap-6">
            {projects.map((project, index) => (
              <Card key={index} className="card-gradient border-primary/20 shadow-elevated hover:shadow-lg transition-all group overflow-hidden h-full flex flex-col">
                <CardHeader className="pb-4">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl ${getGradientClasses(project.gradient)} text-white shadow-lg group-hover:scale-110 transition-transform`}>
                      {project.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                        <Badge variant="secondary" className="text-xs">
                          {project.category}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{project.period} · {project.location}</span>
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-gradient transition-colors">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4 md:space-y-6 flex-grow flex flex-col px-4 md:px-6">
                  <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                    {project.description}
                  </p>

                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-foreground mb-3">Key Achievements</h4>
                    {project.achievements.map((achievement, achIndex) => (
                      <div key={achIndex} className="flex gap-3 p-3 bg-background/50 rounded-lg border border-primary/10">
                        <div className="flex-shrink-0 mt-0.5">
                          <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center">
                            <Zap className="w-3 h-3 text-primary" />
                          </div>
                        </div>
                        <div>
                          <div className="text-primary font-semibold text-sm">
                            {achievement.metric}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex-grow">
                    <h4 className="text-sm font-semibold text-foreground mb-3">Tools Used</h4>
                    <div className="flex flex-wrap gap-2 min-h-[60px]">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Card className="card-gradient border-primary/20 shadow-elevated max-w-2xl mx-auto">
            <CardContent className="p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-bold mb-4 text-center">
                Interested in <span className="text-gradient">Collaboration?</span>
              </h3>
              <p className="text-muted-foreground mb-6 text-center">
                I'm always excited to work on challenging projects in project management, agile delivery, and cross-functional leadership. Let's discuss how we can deliver impact together.
              </p>
              <div className="flex justify-center">
                <Button variant="gradient" size="lg" asChild>
                  <a href="mailto:shweta.bhatt.me@gmail.com">
                    Get In Touch
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Projects;
