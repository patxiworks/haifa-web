import React from 'react';
import { motion } from 'framer-motion';

const AboutSection = () => {
  return (
    <section id="about" className="py-24 md:py-32 pb-10 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-8">
            Introduction to HAI<span className="f">f</span>A
          </h2>
          <div className="w-24 h-1.5 bg-primary rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="prose prose-lg md:prose-xl max-w-none text-foreground/90 space-y-8"
        >
          <p className="herotext text-xl md:text-2xl font-medium text-foreground leading-relaxed">
            Artificial intelligence is on the cusp of transforming nearly every sphere of human activity, with the potential of surpassing earlier technological shifts that reshaped economic, social, and cultural life.
          </p>

          <p>
            While global discourse is frequently dominated by existential fears of artificial intelligence, these speculative concerns often distract from far less dystopian considerations. The greater danger lies not in spectacular threats of human extinction, but rather in the gradual reconfiguration of cultural and social life, economic relations, institutional order, and anthropological self-understanding.
          </p>

          <div className="-ml-10 my-12 p-8 bg-secondary border-l-4 border-secondary rounded-r-2xl">
            <p className="herotext text-lg text-secondary-foreground m-0 pl-2 sm:pl-2">
              These technological transformations are especially significant in African contexts, where AI encounters a distinct set of historical, social, economic, and cultural realities. The continent faces, on the one hand, the risk of deepening forms of technological dependency and exclusion, and, on the other, the opportunity to shape AI in ways that are more responsive to its own needs, priorities, and lived realities.
            </p>
          </div>

          <p>
            Recognizing the complexity of these challenges, the Human-centred Artificial Intelligence for Africa (HAIfA) project adopts a rigorously interdisciplinary approach. We bridge philosophy, anthropology, the social sciences, economics, law, policy, and technology. This convergence of disciplines is essential to grasp the full spectrum of AI's impact on human life and societal structures.
          </p>

          <p>
            Our ultimate goal is not merely academic observation, but the development of practical, actionable responses grounded in deep theoretical reflection. By centering African perspectives and human dignity, HAIfA seeks to guide the design, deployment, and governance of AI systems that truly serve human flourishing across the continent.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;