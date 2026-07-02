"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { ExternalLink, Folder } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

export default function Projects() {
  const projects = [
    {
      title: "Sistema de controle de rádios",
      description: "Plataforma para gestão e controle de equipamentos de rádio comunicação (HT). Auxilia no registro, calibração e manutenção do inventário corporativo.",
      tags: ["React", "Node.js", "MongoDB"],
      github: "https://github.com/kauecorrea",
      demo: "#",
    },
    {
      title: "Corretora de Imóveis",
      description: "Site institucional e plataforma de captação de leads para corretora, com CMS integrado para gerenciamento dinâmico de imóveis.",
      tags: ["TypeScript", "Next.js", "Sanity"],
      github: "https://github.com/kauecorrea",
      demo: "https://kauecorrea.github.io/corretor-imoveis/",
    },
    {
      title: "Casa Vieira",
      description: "E-commerce/catálogo digital para loja de materiais de construção, com interface otimizada para conversão e alta performance.",
      tags: ["React", "TypeScript", "Vite"],
      github: "https://github.com/kauecorrea",
      demo: "https://kauecorrea.github.io/casa-vieira/",
    },
    {
      title: "WS Construções",
      description: "Website moderno e rápido para distribuidora de materiais de construção, focando na apresentação de produtos e contato comercial.",
      tags: ["React", "TypeScript", "Vite"],
      github: "https://github.com/kauecorrea",
      demo: "https://kauecorrea.github.io/ws-construcoes/",
    }
  ];

  return (
    <section id="projetos" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Projetos em Destaque" 
          subtitle="Alguns dos meus trabalhos recentes focados em resolver problemas reais através de código."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass rounded-2xl p-6 md:p-8 flex flex-col h-full group hover:border-primary/50 transition-colors relative overflow-hidden"
            >
              {/* Hover gradient effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-accent/5 transition-colors duration-500" />
              
              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Folder size={24} />
                </div>
                <div className="flex gap-4">
                  {project.github !== "#" && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-white transition-colors">
                      <GithubIcon size={20} />
                    </a>
                  )}
                  {project.demo !== "#" && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-white transition-colors">
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>
              
              <div className="flex-1 relative z-10">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-auto relative z-10">
                {project.tags.map((tag, i) => (
                  <span 
                    key={i} 
                    className="text-xs font-medium px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
