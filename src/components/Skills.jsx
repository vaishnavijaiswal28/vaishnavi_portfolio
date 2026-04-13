import { motion } from 'framer-motion';
import { Code, Layers, Database, Layout, GitBranch, Sparkles } from 'lucide-react';
import './Skills.css';

const skills = [
  { name: 'Java & Python', icon: Code, color: '#f7df1e' },
  { name: 'HTML, CSS, JavaScript', icon: Layout, color: '#e34f26' },
  { name: 'Generative AI (LLMs, RAG)', icon: Sparkles, color: '#8b5cf6' },
  { name: 'LangChain & Hugging Face', icon: Layers, color: '#3b82f6' },
  { name: 'MySQL Database', icon: Database, color: '#4479a1' },
  { name: 'Git & GitHub', icon: GitBranch, color: '#f05032' },
];

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">02. Skills</span>
          <h2>Technical Arsenal</h2>
        </motion.div>
        <div className="skills-grid">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              className="skill-card glass"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -6, borderColor: skill.color + '44' }}
            >
              <skill.icon size={32} color={skill.color} strokeWidth={1.5} />
              <span className="skill-name">{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
