"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { Layout, Server, Wrench, TerminalSquare } from "lucide-react";

export default function Skills() {
  const categories = [
    {
      title: "Frontend",
      icon: <Layout size={24} className="text-primary" />,
      skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Vite", "Tailwind CSS"],
    },
    {
      title: "Backend & Dados",
      icon: <Server size={24} className="text-primary" />,
      skills: ["Node.js", "MongoDB", "Sanity"],
    },
    {
      title: "Suporte & Infraestrutura",
      icon: <Wrench size={24} className="text-primary" />,
      skills: [
        "Manutenção de HW/SW", 
        "Configuração de Rede/IP", 
        "Suporte Técnico", 
        "Telecomunicações", 
        "Rádios Comunicadores (HT)"
      ],
    },
    {
      title: "Ferramentas",
      icon: <TerminalSquare size={24} className="text-primary" />,
      skills: ["Git", "GitHub", "Word", "Excel", "PowerPoint"],
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
  };

  return (
    <section id="skills" className="py-24 relative bg-card/30">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Skills & Tecnologias" 
          subtitle="Minha caixa de ferramentas, combinando desenvolvimento de software e infraestrutura de TI."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {categories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass rounded-2xl p-6 hover:border-primary/50 transition-all group"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold text-foreground mb-6">
                {category.title}
              </h3>
              
              <motion.ul 
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2"
              >
                {category.skills.map((skill, i) => (
                  <motion.li 
                    key={i}
                    variants={item}
                    className="text-sm font-medium px-3 py-1.5 bg-background border border-border rounded-lg text-muted-foreground group-hover:border-primary/30 transition-colors"
                  >
                    {skill}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
