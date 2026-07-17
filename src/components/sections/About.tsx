"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { GraduationCap, BookOpen, Code2 } from "lucide-react";

export default function About() {
  const courses = [
    {
      name: "Programação Web",
      institution: "Rocketseat",
      desc: "HTML, CSS, JavaScript, Git e GitHub",
      icon: <Code2 size={20} className="text-primary" />
    },
    {
      name: "Fundamentos da Programação",
      institution: "Rocketseat",
      desc: "Lógica e funcionamento de computadores",
      icon: <BookOpen size={20} className="text-primary" />
    },
    {
      name: "Lógica de Programação",
      institution: "TimTec",
      desc: "Estruturas lógicas e algoritmos",
      icon: <BookOpen size={20} className="text-primary" />
    }
  ];

  return (
    <section id="sobre" className="py-24 relative">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Sobre Mim" 
          subtitle="Conheça um pouco mais sobre minha trajetória, formação e objetivos profissionais."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mt-12">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6 text-muted-foreground leading-relaxed text-lg"
          >
            <p>
              Sou o <strong className="text-foreground">Kauê Henrique Corrêa Palheta</strong>, tenho 21 anos e moro em Ananindeua - Pará. 
              Com um perfil prestativo e foco em resultados, possuo grande facilidade para aprender 
              rápido e me adaptar a mudanças.
            </p>
            <p>
              Minha atuação abrange tanto o <strong>desenvolvimento de software</strong> quanto a área de <strong>suporte e infraestrutura de TI</strong>. 
              Estou sempre disposto a aprender novas tecnologias, identificar oportunidades e criar 
              soluções de maneira ágil e eficiente.
            </p>
            <p>
              Atualmente busco atuar como Desenvolvedor Júnior, Analista de TI ou Suporte, agregando valor 
              através do comprometimento na entrega de resultados.
            </p>
          </motion.div>

          {/* Education & Courses */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            {/* Formação */}
            <div className="glass rounded-2xl p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors" />
              
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-primary/20 rounded-xl">
                  <GraduationCap size={24} className="text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">Engenharia de Software</h3>
                  <p className="text-primary">Uniasselvi</p>
                </div>
              </div>
              <p className="text-muted-foreground">
                Atualmente cursando o 8º semestre. Foco em engenharia de requisitos, 
                arquitetura de software e desenvolvimento ágil.
              </p>
            </div>

            {/* Courses */}
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <BookOpen size={20} className="text-primary" />
                Cursos Complementares
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {courses.map((course, idx) => (
                  <div key={idx} className="glass rounded-xl p-4 hover:border-primary/50 transition-colors">
                    <div className="mb-2">
                      {course.icon}
                    </div>
                    <h4 className="font-bold text-foreground text-sm mb-1">{course.name}</h4>
                    <p className="text-xs text-primary mb-2">{course.institution}</p>
                    <p className="text-xs text-muted-foreground">{course.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
