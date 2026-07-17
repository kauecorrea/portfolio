"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { Briefcase, Calendar } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      role: "Voluntário Civil (Suporte e Telecomunicações)",
      company: "PMPA – Comando Geral da Polícia Militar do Pará",
      period: "Agosto de 2025 – Até o momento",
      description: [
        "Atua na Seção de Informática, na área de Suporte e Telecomunicações",
        "Programação, manutenção e calibração de rádios comunicadores (HT) da corporação",
        "Presta suporte técnico a equipamentos de informática e rede",
        "Auxilia na manutenção preventiva e corretiva de sistemas e dispositivos de comunicação",
        "Colabora na implantação e atualização da infraestrutura de telecomunicações",
        "Apoia as operações internas com configuração e suporte de equipamentos de TI e rádio",
      ]
    },
    {
      role: "Estagiário de TI",
      company: "FASEPA – Fundação de Atendimento Socioeducativo",
      period: "Janeiro de 2023 – Janeiro de 2025",
      description: [
        "Manutenção de computadores (hardware e software)",
        "Configuração de IP e estruturação de rede local",
        "Suporte técnico direto aos usuários da fundação",
        "Solução de problemas na rede corporativa: servidores, estações de trabalho, impressoras, circuito de telecomunicações",
      ]
    }
  ];

  return (
    <section id="experiencia" className="py-24 relative bg-card/30">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Experiência Profissional" 
          subtitle="Minha trajetória atuando na resolução de problemas, suporte e infraestrutura tecnológica."
        />

        <div className="max-w-4xl mx-auto mt-12 relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className={`flex flex-col md:flex-row gap-8 items-start relative ${
                  idx % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Dot */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-background border-4 border-primary items-center justify-center z-10">
                  <Briefcase size={16} className="text-primary" />
                </div>

                {/* Content */}
                <div className="w-full md:w-1/2 glass rounded-2xl p-6 hover:border-primary/50 transition-colors group">
                  <div className="flex items-center gap-2 text-primary text-sm font-medium mb-2">
                    <Calendar size={16} />
                    <span>{exp.period}</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {exp.role}
                  </h3>
                  <h4 className="text-muted-foreground font-medium mb-4">
                    {exp.company}
                  </h4>
                  
                  <ul className="space-y-2">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-muted-foreground text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
