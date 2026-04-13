import { motion } from 'framer-motion';
import { ExternalLink, Code2 } from 'lucide-react';
import './Projects.css';

const projects = [
  {
    title: 'AI Document Question Answering',
    description: 'A Generative AI-based QA system utilizing Retrieval-Augmented Generation (RAG). Integrates vector embeddings for accurate context retrieval and reduces LLM hallucinations.',
    tags: ['Python', 'LangChain', 'Hugging Face', 'FAISS', 'OpenAI'],
    gradient: 'linear-gradient(135deg, #1e3a5f 0%, #0f172a 100%)',
    github: 'https://github.com/vaishnavijaiswal28/Chatbot'
  },
  {
    title: 'Quiz Application',
    description: 'A robust quiz platform with dedicated UI creation, response flow handling, and dynamic result display features powered by a structured Java backend.',
    tags: ['Java', 'JSP / Servlets', 'MySQL', 'JavaScript'],
    gradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
    github: 'https://github.com/vaishnavijaiswal28'
  },
  {
    title: 'Student Performance Analysis',
    description: 'A real-time web development project built in an agile environment to evaluate and optimize student metric analytics.',
    tags: ['Web Dev', 'Git', 'UI/UX Optimization'],
    gradient: 'linear-gradient(135deg, #0d1117 0%, #161b22 100%)',
    github: 'https://github.com/vaishnavijaiswal28'
  },
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">03. Projects</span>
          <h2>Featured Work</h2>
        </motion.div>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              className="project-card glass"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -8 }}
            >
              <div className="project-image" style={{ background: p.gradient }}>
                <span className="project-number">0{i + 1}</span>
              </div>
              <div className="project-info">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="project-tags">
                  {p.tags.map(tag => (
                    <span className="tag" key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Repository"><Code2 size={18} /></a>
                  <a href="#" aria-label="Live Demo"><ExternalLink size={18} /></a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
