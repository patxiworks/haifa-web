import React from 'react';
import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Users, BookOpen, Globe2, Scale, TrendingUp, Cpu, Network } from 'lucide-react';
const ResearchAreasSection = () => {
  const researchAreas = [{
    id: 'anthropology',
    icon: Users,
    title: 'Anthropology',
    description: 'This area, the foundation of HAIfA’s approach, examines what it means to be human in an age of AI, with particular attention to a fundamental understanding of personhood, community, dignity, agency, and flourishing. It aims to explore how AI can challenge or distort conceptions of the human person by reducing intelligence to calculation, prediction, or output, and it asks how philosophical, cultural, and religious traditions in an African context can contribute to richer and more adequate accounts of human identity and value.'
  }, {
    id: 'human-development',
    icon: BookOpen,
    title: 'Human Development',
    description: 'This area focuses on the effects of AI on education, work, skills, and the formation of human capacities in African societies. It explores how AI is likely to reshape learning systems, professional life, and access to opportunity, while also asking how African individuals and communities can be equipped not merely to cope with these changes, but to flourish within them. Particular attention is given to employment, reskilling, digital literacy, and the future of meaningful work on the continent.'
  }, {
    id: 'society',
    icon: Globe2,
    title: 'Society',
    description: 'This area studies the impact of AI on African social and cultural life, including family, community, media, language, religion, communication, and everyday practices. It is concerned with how AI technologies may reshape relationships, cultural expression, public discourse, and social norms, and with how they interact with the diverse moral traditions, communal structures, and lived realities of African societies.'
  }, {
    id: 'governance',
    icon: Scale,
    title: 'Governance',
    description: 'This area addresses the policy, legal, and institutional questions raised by AI in African contexts. It explores how African states, regional bodies, and public institutions can develop frameworks for regulation, accountability, justice, and rights that are responsive to local realities rather than simply imported from elsewhere. It will also consider the role of Africa in global AI governance and the need for the continent to participate more actively in shaping the norms and rules that will govern these technologies.'
  }, {
    id: 'political-economy',
    icon: TrendingUp,
    title: 'Political Economy',
    description: 'This area investigates the economic and geopolitical implications of AI for Africa, especially in relation to inequality, labour markets, technological dependency, infrastructure, and global power. It examines whether AI will deepen the gap between technologically dominant and less technologically advanced societies, or whether it can be harnessed in ways that promote greater inclusion, local innovation, and African technological sovereignty. It is especially concerned with questions of access, ownership, extraction, and participation in the global AI economy.'
  }, {
    id: 'technology',
    icon: Cpu,
    title: 'Technology',
    description: 'This area focuses on the design, adaptation, and evaluation of AI systems in ways that are responsive to African needs and realities. It includes research on human-centred design, low-resource AI, local language technologies, data quality, inclusiveness, transparency, and safety. The aim is not only to critique existing technologies, but also to encourage the development of technical approaches that are better suited to African contexts, constraints, and aspirations.'
  }];
  return <section id="research" className="pt-15 py-24 md:py-32 bg-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6
      }} className="mb-16">
          <h2 className="herotext text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Research Areas
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Our interdisciplinary framework investigates the multifaceted impacts of artificial intelligence across six core domains.
          </p>
          <div className="w-24 h-1.5 bg-primary rounded-full mt-8" />
        </motion.div>

        <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6,
        delay: 0.2
      }} className="mb-16">
          <Accordion type="single" collapsible className="space-y-6">
            {researchAreas.map(area => {
            const Icon = area.icon;
            return <AccordionItem key={area.id} value={area.id} className="bg-white border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                  <AccordionTrigger className="px-6 py-3 hover:no-underline group">
                    <div className="flex items-center gap-5 text-left">
                      <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors duration-200">
                        <Icon className="w-7 h-7 text-primary" />
                      </div>
                      <span className="herotext text-xl font-semibold text-foreground">
                        {area.title}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-8 pt-2">
                    <div className="sm:pl-[4.75rem] pr-4">
                      <p className="text-foreground/80 leading-relaxed">
                        {area.description}
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>;
          })}
          </Accordion>
        </motion.div>

        <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6,
        delay: 0.4
      }} className="bg-primary text-primary-foreground rounded-2xl p-8 md:p-10 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 opacity-10 pointer-events-none">
            <Network className="w-48 h-48" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <Network className="w-6 h-6 text-primary-foreground/80" />
              <h3 className="text-2xl font-bold">Interdisciplinary focus</h3>
            </div>
            <p className="text-lg leading-relaxed text-primary-foreground/90">
              These six research areas are not discrete silos but mutually informing lines of inquiry. HAIfA approaches AI as a deeply integrated technological, developmental, social, economic, political, and anthropological phenomenon. Insights from one domain continuously shape and refine our understanding of the others, ensuring a holistic perspective on AI in Africa.
            </p>
          </div>
        </motion.div>
      </div>
    </section>;
};
export default ResearchAreasSection;