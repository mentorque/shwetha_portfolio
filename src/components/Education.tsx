import { Button } from "@/components/ui/button";

const Education = () => {
  const education = [
    {
      degree: "M.Sc. in Project Management",
      school: "UCD Michael Smurfit Business School",
      location: "Ireland",
      period: "2023 – 2024",
      grade: "GPA 3.44",
      coursework: ["Project Lifecycle", "Agile & Waterfall", "Risk & Governance", "Stakeholder Management", "Business Analysis", "Strategic Delivery"],
      logo: "UCD"
    },
    {
      degree: "Bachelors of Commerce",
      school: "University of Delhi",
      location: "India",
      period: "2018 – 2021",
      grade: "GPA 8.09",
      coursework: ["Commerce", "Business Studies", "Economics", "Accountancy", "Organizational Behavior"],
      logo: "DU"
    }
  ];

  const volunteering = [
    {
      name: "Ireland Chapter of PMI (Project Management Institute)",
      role: "Community & Events Support",
      period: "Oct 2025 – Present",
      details: "Supporting community engagement by coordinating events and stakeholder communications, ensuring seamless execution."
    }
  ];

  const certifications = [
    {
      name: "Aha! Product Management Professional Certificate",
      issuer: "Aha!",
      href: "/CertificateOfCompletion_Aha Product Management Professional Certificate.pdf"
    },
    {
      name: "Certified Scrum Product Owner (CSPO)",
      issuer: "Scrum Alliance",
      href: "/CSPO.pdf"
    },
    {
      name: "PRINCE2 Practitioner",
      issuer: "AXELOS / PeopleCert",
      href: "/PRINCE2 Practitioner.pdf"
    }
  ];

  return (
    <section id="education" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Education, Certifications & Volunteering
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            M.Sc. in Project Management from UCD Smurfit, Ireland, and B.Com from University of Delhi. 
            Certified in product management and project management best practices, and an active volunteer with PMI Ireland Chapter.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {education.map((edu, index) => (
            <div key={index} className="bg-gray-900 rounded-lg p-8 border border-gray-700 hover:border-blue-500 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div className="flex items-center gap-4 mb-4 md:mb-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                    {edu.logo}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{edu.degree}</h3>
                    <p className="text-blue-400 font-semibold text-lg">{edu.school}</p>
                    <p className="text-gray-500 text-sm">{edu.location}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-gray-300 font-medium">{edu.period}</p>
                  <p className="text-green-400 font-semibold">{edu.grade}</p>
                </div>
              </div>

              <div className="border-t border-gray-700 pt-6">
                <h4 className="text-lg font-semibold text-gray-300 mb-3">
                  Relevant Focus:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework.map((course, courseIndex) => (
                    <span 
                      key={courseIndex}
                      className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm border border-gray-600"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Certifications */}
          <div className="mt-8">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">Certifications</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="bg-gray-900 rounded-lg p-6 border border-gray-700 hover:border-blue-500 transition-all duration-300 text-center flex flex-col justify-between items-center gap-3 h-full"
                >
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-1">
                      {cert.name}
                    </h4>
                    <p className="text-sm text-blue-400">{cert.issuer}</p>
                  </div>
                  <Button asChild variant="outline" size="sm" className="mt-1">
                    <a
                      href={cert.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Certificate
                    </a>
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Volunteering */}
          <div className="mt-8">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">Volunteering</h3>
            <div className="space-y-6">
              {volunteering.map((item, index) => (
                <div key={index} className="bg-gray-900 rounded-lg p-6 border border-gray-700 hover:border-blue-500 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <h4 className="text-xl font-bold text-white">{item.name}</h4>
                      <p className="text-blue-400 font-medium">{item.role}</p>
                      <p className="text-gray-400 text-sm mt-2">{item.details}</p>
                    </div>
                    <p className="text-gray-400 font-medium text-sm sm:text-right">{item.period}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
