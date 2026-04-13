import { motion } from "framer-motion";
import { Video, Dumbbell, TrendingUp, ChefHat, ExternalLink, Plane } from "lucide-react";
import { passions } from "@/data/portfolioData";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Video,
  Dumbbell,
  TrendingUp,
  ChefHat,
  Plane,
};

const Passions = () => {
  return (
    <section id="passions" className="section-padding">
      <div className="container-narrow">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Passions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Beyond code — what keeps me curious and growing.
          </p>
        </motion.div>

        {/* Passions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {passions.map((passion, index) => {
            const IconComponent = iconMap[passion.icon];

            return (
              <motion.div
                key={passion.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-2xl p-6 card-hover"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    {IconComponent && <IconComponent className="w-6 h-6 text-primary" />}
                  </div>

                  <div className="flex-1">
                    <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                      {passion.title}
                    </h3>

                    <p className="text-muted-foreground mb-4">
                      {passion.description}
                    </p>

                    {/* Gear Section */}
                    {passion.gear && passion.gear.length > 0 && (
                      <div className="pt-4 border-t border-border">
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
                          My Gear
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {passion.gear.map((item) =>
                            item.url ? (
                              <a
                                key={item.name}
                                href={item.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                              >
                                {item.name}
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            ) : (
                              <span
                                key={item.name}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors duration-300 cursor-default"
                              >
                                {item.name}
                              </span>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Passions;