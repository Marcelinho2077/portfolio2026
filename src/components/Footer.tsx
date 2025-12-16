import { personalInfo } from "@/data/portfolioData";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-4 border-t border-border">
      <div className="container-narrow">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} {personalInfo.name}. Built with care.
          </p>
          <p className="text-sm text-muted-foreground">
            Made with React + Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
