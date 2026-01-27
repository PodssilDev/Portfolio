import { Code2, Users, LockKeyhole, School } from "lucide-react"

const highlight = [
    {
        icon: Code2,
        title: "Deployment & Development",
        description: "Experience in deploying and developing applications using modern DevOps practices and tools."
    },

    {
        icon: Users,
        title: "Team Collaboration",
        description: "Proven ability to work effectively in team environments, contributing to project success through collaboration and communication." 
    },

    {
        icon: LockKeyhole,
        title: "Security Awareness",
        description: "Understanding of security best practices and implementation of secure coding techniques to protect applications and data." 
    },
    {
        icon: School,
        title: "Continuous Learning",
        description: "Committed to staying updated with the latest industry trends and technologies through continuous learning and professional development." 
    },
]

export const About = () => {
    return (
        <section id = "about" className = "py-32 relative overflow-hidden">
            <div className ="container mx-auto px-6 relative z-10">
                <div className = "grid lg:grid-cols-2 gap-16 items-center">
                    <div className = "space-y-8">
                        <div className = "animate-fade-in">
                        <span className = "text-secondary-foreground text-sm font-medium tracking-wider uppercase">About Me</span>
                    </div>
                    <h2 className = "text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
                        Security{" "} 
                        <span className = "font-serif italic font-normal text-white">
                         at every layer.
                        </span>
                    </h2>
                    <div  className = "space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
                        <p>
                        Passionate about cybersecurity and software development, 
                        with a particular interest in Red Team and Blue Team environments. 
                        My focus is on understanding and strengthening systems from 
                        both offensive (penetration testing, attack simulation) and 
                        defensive (monitoring, incident response, and hardening) perspectives. 
                        </p>
                        <p>
                            I have experience teaching programming at the university level, 
                            where I taught Python courses and fostered logical thinking and 
                            problem-solving skills. I also possess excellent English skills 
                            and knowledge of Scrum, NIST, ITIL, COBIT, and ISO 27001. 
                            </p>
                            <p>
                            My knowledge in DevOps, DevSecOps, and QA complements my profile, 
                            enabling me to integrate security into the software development 
                            lifecycle and optimize the continuous delivery of secure applications.  
                            My goal is to develop professionally in teams that value comprehensive 
                            security, applied research, and continuous improvement, contributing to 
                            strengthening the cybersecurity culture within the organization. 
                            </p>
                    </div>
                    <div className = "glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
                        <p className = "text-lg font-medium italic text-foreground">
                            My mission is to design and build secure, reliable systems by integrating security into every stage of the software development lifecycle. I strive to continuously learn, automate, and apply best practices to protect applications, data, and infrastructure from evolving threats. My goal is to contribute to teams where security is a core engineering value, not an afterthought.
                        </p>
                    </div>
                </div>
                <div className = "grid sm:grid-cols-2 gap-6">
                    {highlight.map((item, index) => (
                        <div key ={index} className = "glass rounded-2xl p-6 animate-fade-in" style ={{animationDelay: `${(index + 1) * 100}ms`}}>
                            <div className = "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                            <item.icon className = "w-6 h-6 text-primary"/>
                            </div>
                            <h3 className = "text-lg font-semibold mb-2">{item.title}</h3>
                            <p className = "text-sm text-muted-foreground">{item.description}</p>
                        </div>))}
                </div>
                </div>
            </div>
            </section>
    )
}