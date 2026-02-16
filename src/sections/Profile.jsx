import { Button } from "@/components/Button";
import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";

const programmingLanguages = [
  "python.svg",
  "HTML.svg",
  "CSS.svg",
  "JS.svg",
  "java.svg",
  "Spring_Boot.svg",
  "React.svg",
  "MySQL_logo.svg",
  "docker.svg",
  "jenkins.svg",
  "aws.svg",
  "linux.svg",
  "github.svg",
  "kali.png",
  "sonarqube.svg",
  "ZAP.png",
];

export const Profile = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/profile-bg.jpg"
          alt="Profile Background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/80 to-background" />
      </div>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(35)].map((_, index) => (
          <div
            key={index}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              backgroundColor: "#20B2A6",
              animation: `slow-drift  ${15 + Math.random() * 20}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>
      <div className="container mx-auto px-6 pt-32 pb-30 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                DevSecOps & Cybersecurity Enthusiast
              </span>
            </div>
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:7xl font-bold leading-tight animate-fade-in animation-delay-200">
                👋 Greetings, I'm John
                <br />{" "}
                <span className="text-primary glow-text">(PodssilDev)</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-800">
                I'm a Computer Science Engineer from Chile. I'm very interested
                in the field of Cybersecurity and secure software development.
                Open to opportunities in DevSecOps and Cybersecurity both
                natively and international (remotely).
              </p>
            </div>
            <div className="flex flex-wrap gap-4 animated-fade-in-300">
              <a href="#contact">
                <Button className="cursor-pointer" size="lg">
                  Contact Me <ArrowRight className="w-5 h-5" />
                </Button>
              </a>
              <a href="CV English - John Serrano Carrasco 2026.pdf" download>
                <AnimatedBorderButton className="cursor-pointer">
                  {" "}
                  <Download className="w-5 h-5" /> Download CV
                </AnimatedBorderButton>
              </a>
            </div>
            <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
              <span className="text-sm text-muted-foreground">
                Follow me on:
              </span>
              {[
                { icon: Github, href: "https://github.com/PodssilDev" },
                {
                  icon: Linkedin,
                  href: "https://www.linkedin.com/in/podssildev/",
                },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="p-2 rounded-full  glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                >
                  {<social.icon className="w-5 h-5" />}
                </a>
              ))}
            </div>
          </div>
          <div className="relative animated-fade-in animation-delay-300">
            <div className="relative max-w-md mx-auto">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/30 via-transparent to-primary/10 blur-2xl animate-pulse" />
              <div className="relative glass rounded-3xl p-2 glow-border">
                <img
                  src="/profile-picture.jpeg"
                  alt="John Serrano"
                  className="w-full aspect-[4-5] object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="mt-20 animate-fade-in animation-delay-600">
          <p className="text-sm text-muted-foreground mb-6 text-center">
            Technologies and tools I mostly work with
          </p>
          <div className="relative overflow-hidden">
            <div className="flex animate-marquee">
              {[...programmingLanguages, ...programmingLanguages].map(
                (language, index) => (
                  <div key={index} className="flex-shrink-0 px-8 py-4">
                    <img
                      src={language}
                      className="h-12 object-contain transition-all duration-300"
                    />
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
