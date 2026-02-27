import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Zap, Leaf } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const Projects = () => {
  const projects = [
    {
      title: "Children’s Grief Centre – Social Impact Campaign",
      description:
        "Led a social media and awareness campaign for the Children’s Grief Centre during Children’s Bereavement Week, raising €5,000 to support grieving children in Limerick, Ireland and strengthening the organisation’s online presence.",
      icon: <Zap className="w-8 h-8" />,
      achievements: [
        {
          metric: "€5,000 Raised for Children",
          description:
            "Delivered a focused campaign that raised €5,000 to support grieving children, enabling the organisation to hire additional staff and begin reducing a 227-child waiting list."
        },
        {
          metric: "Doubled Key Post Reach",
          description:
            "Used daily analytics-driven adjustments to content formats (posts, videos, infographics) to double reach on key posts and increase engagement throughout Children’s Bereavement Week."
        },
        {
          metric: "Community & Stakeholder Engagement",
          description:
            "Coordinated with local influencers and businesses, including a 'wear purple' initiative, to boost participation and build long-term community awareness of childhood grief."
        }
      ],
      technologies: [
        "Monday.com",
        "Gantt Charts",
        "Social Media Analytics",
        "Content Planning",
        "Stakeholder Coordination"
      ],
      category: "Academic Project",
      gradient: "from-purple-500 to-pink-500",
      period: "2024",
      location: "Ireland"
    },
    {
      title: "Sunflower Recycling – Integrated Growth Plan",
      description:
        "Addressed weak branding, funding instability, and lack of structure for a social enterprise by designing a concise business plan, B2B marketing strategy, and social media plan to support growth and hiring.",
      icon: <Leaf className="w-8 h-8" />,
      achievements: [
        {
          metric: "Structured Business & Funding Plan",
          description:
            "Developed a clear mission, operational model, and market analysis to streamline planning and strengthen funding pitches."
        },
        {
          metric: "Client Growth & Community Engagement",
          description:
            "Designed a B2B marketing strategy and social media plan to grow the client base and improve community engagement, targeting an increase from 27 to 38 part-time hires."
        },
        {
          metric: "Grant Pipeline & Task Management",
          description:
            "Curated funding sources and a grant application guide to reduce administrative effort and managed delivery using Trello for improved team efficiency."
        }
      ],
      technologies: [
        "Trello",
        "Canva",
        "Business Planning",
        "B2B Marketing",
        "Grant Research",
        "Stakeholder Mapping"
      ],
      category: "Academic Project",
      gradient: "from-green-500 to-emerald-500",
      period: "Jan 2024 – April 2024",
      location: "Ireland"
    },
    {
      title: "NextGen FinTech App – Capstone Project",
      description:
        "Developed a business plan for a FinTech firm launching a NextGen app for millennials and Gen Z, combining AI, DeFi, and gamified financial education to improve savings, investments, and financial literacy.",
      icon: <Zap className="w-8 h-8" />,
      achievements: [
        {
          metric: "Market Gap Analysis",
          description:
            "Identified unmet needs around financial literacy, savings discipline, and engagement for younger users in a competitive FinTech landscape."
        },
        {
          metric: "Scalable Product Strategy",
          description:
            "Outlined an architecture and feature roadmap that supports scalability, compliance considerations, and iterative product releases."
        },
        {
          metric: "Regulatory & Risk Considerations",
          description:
            "Assessed regulatory, competitive, and operational risks for AI and DeFi features, defining mitigations and positioning the app as a compliant, future-ready solution."
        }
      ],
      technologies: [
        "Business Model Design",
        "Market Research",
        "AI & DeFi Concepts",
        "Gamification",
        "Go-to-Market Planning"
      ],
      category: "Capstone Project",
      gradient: "from-blue-500 to-cyan-500",
      period: "2024",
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
            Academic <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Three academic projects combining social impact, social enterprise growth, and FinTech innovation as part of M.Sc. in Project Management.
          </p>
        </div>

        <div className="relative max-w-3xl mx-auto">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {projects.map((project, index) => (
                <CarouselItem key={index}>
                  <Card className="card-gradient border-primary/20 shadow-elevated hover:shadow-lg transition-all group overflow-hidden h-full flex flex-col">
                    <CardHeader className="pb-4">
                      <div className="flex items-start gap-4">
                        <div
                          className={`p-3 rounded-xl ${getGradientClasses(
                            project.gradient
                          )} text-white shadow-lg group-hover:scale-110 transition-transform`}
                        >
                          {project.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
                            <Badge variant="secondary" className="text-xs">
                              {project.category}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {project.period} · {project.location}
                            </span>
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
                        <h4 className="text-sm font-semibold text-foreground mb-3">
                          Key Achievements
                        </h4>
                        {project.achievements.map((achievement, achIndex) => (
                          <div
                            key={achIndex}
                            className="flex gap-3 p-3 bg-background/50 rounded-lg border border-primary/10"
                          >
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
                        <h4 className="text-sm font-semibold text-foreground mb-3">
                          Tools Used
                        </h4>
                        <div className="flex flex-wrap gap-2 min-h-[60px]">
                          {project.technologies.map((tech, techIndex) => (
                            <Badge
                              key={techIndex}
                              variant="outline"
                              className="text-xs"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-0" />
            <CarouselNext className="right-0" />
          </Carousel>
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
