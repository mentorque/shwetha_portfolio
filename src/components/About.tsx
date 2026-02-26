import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ClipboardList, Users, Wrench } from "lucide-react";

const About = () => {
  const skillCategories = [
    {
      icon: <ClipboardList className="w-6 h-6" />,
      title: "Methodologies",
      skills: ["Agile", "Waterfall", "PRINCE2", "Scrum Ceremonies", "Continuous Improvement", "Risk Management"]
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Competencies",
      skills: ["Stakeholder Management", "Governance & Compliance", "People Management", "Change Management", "Strong Communication", "Cross-functional Collaboration", "Problem-Solving", "Organizational Skills", "Adaptability", "Task Prioritization"]
    },
    {
      icon: <Wrench className="w-6 h-6" />,
      title: "Tools",
      skills: ["Jira", "Confluence", "Power BI", "Monday.com", "Trello", "Canva", "MS Suite (Excel, Project)", "SQL"]
    }
  ];

  return (
    <section id="about" className="py-24 px-4 bg-gray-800">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">
            About <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Me</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          {/* About Me */}
          <Card className="card-gradient border-primary/20 shadow-elevated">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4 text-gradient">Professional Summary</h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Project Management Professional with 3+ years of experience delivering cross-functional projects in IT, EdTech, Retail, and HR. Proficient at driving the project lifecycle and comprehensive documentation using Jira and Power BI to optimize workflows, resulting in efficiency gains of up to 30%.
                </p>
                <p>
                  Proven track record of high-impact delivery: reducing operational loss by €5,000 through inventory lifecycle management at Dunnes Stores, and increasing CSAT scores by 40% through agile product alignment at InterviewBit. I bring strong stakeholder management, governance awareness, and a focus on measurable outcomes.
                </p>
                <p>
                  Certified PRINCE2 and CSPO, with hands-on experience in Scrum ceremonies, RAID logs, PIDs, and RACI matrices. Based in Ireland and actively involved in the PMI Ireland Chapter, supporting community engagement and event coordination.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Skills Grid */}
        <div className="space-y-8">
          <h3 className="text-3xl font-bold text-center">
            <span className="text-gradient">Skills</span>
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <Card key={index} className="card-gradient border-primary/20 shadow-elevated hover:shadow-lg transition-all hover:scale-105 group">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-primary group-hover:text-accent transition-colors">
                      {category.icon}
                    </div>
                    <h4 className="font-bold text-lg">{category.title}</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
