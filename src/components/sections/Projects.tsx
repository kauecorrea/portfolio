"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { ExternalLink, Folder } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import Image from "next/image";

export default function Projects() {
  const projects = [
    {
      title: "ATHENAS - Sistema de gestão de rádios",
      description: "Plataforma para gestão e controle de equipamentos de rádio comunicação (HT). Auxilia no registro, calibração e manutenção do inventário corporativo.",
      tags: ["React", "Node.js", "MongoDB"],
      github: "https://github.com/kauecorrea",
      demo: "https://kauecorrea.github.io/athenas-portfolio/",
      image: "/projetos/athenas.png", // <- Salve a imagem com este nome na pasta public/projetos
    },
    {
      title: "Corretora de Imóveis",
      description: "Site institucional e plataforma de captação de leads para corretora, com CMS integrado para gerenciamento dinâmico de imóveis.",
      tags: ["TypeScript", "Next.js", "Sanity"],
      github: "https://github.com/kauecorrea",
      demo: "https://kauecorrea.github.io/corretor-imoveis/",
      image: "/projetos/corretora.png", // <- Salve a imagem com este nome na pasta public/projetos
    },
    {
      title: "Casa Vieira",
      description: "E-commerce/catálogo digital para loja de materiais de construção, com interface otimizada para conversão e alta performance.",
      tags: ["React", "TypeScript", "Vite"],
      github: "https://github.com/kauecorrea",
      demo: "https://kauecorrea.github.io/casa-vieira/",
      image: "/projetos/casa-vieira.png", // <- Salve a imagem com este nome na pasta public/projetos
    },
    {
      title: "WS Construções",
      description: "Website moderno e rápido para distribuidora de materiais de construção, focando na apresentação de produtos e contato comercial.",
      tags: ["React", "TypeScript", "Vite"],
      github: "https://github.com/kauecorrea",
      demo: "https://kauecorrea.github.io/ws-construcoes/",
      image: "/projetos/ws-construcoes.png", // <- Salve a imagem com este nome na pasta public/projetos
    }
  ];

  // Configuração para utilizar o basePath correto em produção no GitHub Pages
  const basePath = process.env.NODE_ENV === 'production' ? '/portfolio' : '';

  return (
    <section id="projetos" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Projetos em Destaque" 
          subtitle="Alguns dos meus trabalhos recentes focados em resolver problemas reais através de código."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass rounded-2xl flex flex-col h-full group hover:border-primary/50 transition-colors relative overflow-hidden"
            >
              {/* Hover gradient effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-accent/5 transition-colors duration-500 pointer-events-none" />
              
              {/* Project Image Gallery */}
              <div className="w-full h-56 md:h-64 relative overflow-hidden bg-background/50 border-b border-border">
                {project.image ? (
                  <div className="w-full h-full relative group-hover:scale-105 transition-transform duration-700">
                    {/* Fallback no caso da imagem não estar configurada, ou utilizando tag <img> normal para evitar problemas com exportação estática se necessário */}
                    <img 
                      src={`${basePath}${project.image}`} 
                      alt={`Print do projeto ${project.title}`}
                      className="w-full h-full object-cover object-top opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent" />
                  </div>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground bg-card/50">
                    <Folder size={48} className="mb-2 opacity-50" />
                    <span className="text-sm font-medium">Em breve</span>
                  </div>
                )}
                
                {/* Header Actions overlaid on image */}
                <div className="absolute top-4 right-4 flex gap-3 z-20">
                  {project.github !== "#" && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-background/80 backdrop-blur border border-border flex items-center justify-center text-foreground hover:text-primary-foreground hover:bg-primary hover:border-primary transition-colors">
                      <GithubIcon size={18} />
                    </a>
                  )}
                  {project.demo !== "#" && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-background/80 backdrop-blur border border-border flex items-center justify-center text-foreground hover:text-primary-foreground hover:bg-primary hover:border-primary transition-colors">
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>
              
              {/* Project Details */}
              <div className="p-6 md:p-8 flex-1 flex flex-col relative z-10">
                <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag, i) => (
                    <span 
                      key={i} 
                      className="text-xs font-medium px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
