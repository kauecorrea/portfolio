import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background/50 backdrop-blur-sm py-12">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-sm font-bold text-white">
                K
              </div>
              <span className="font-space-grotesk font-bold text-lg">
                Kauê<span className="text-primary">.dev</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm text-center md:text-left max-w-sm">
              Construindo experiências digitais modernas, eficientes e focadas no usuário.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/kauecorrea"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-white hover:border-primary/50 transition-all group"
            >
              <GithubIcon size={20} className="group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="https://linkedin.com/in/kkauecorrea/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-white hover:border-primary/50 transition-all group"
            >
              <LinkedinIcon size={20} className="group-hover:scale-110 transition-transform" />
            </a>
            <a
              href="mailto:kauehenrique08@gmail.com"
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-white hover:border-primary/50 transition-all group"
            >
              <Mail size={20} className="group-hover:scale-110 transition-transform" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} Kauê Corrêa. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <Link href="#sobre" className="hover:text-white transition-colors">Sobre</Link>
            <Link href="#projetos" className="hover:text-white transition-colors">Projetos</Link>
            <Link href="#contato" className="hover:text-white transition-colors">Contato</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
