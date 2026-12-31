const SECTIONS = ['about', 'projects', 'skills', 'cv', 'contacts'];
const PROJECTS = ['nvip', 'ssa', 'jammming', 'smart-dashboard'];

// '#projects/ssa' -> { section: 'projects', project: 'ssa' }
function parseHash(hash) {
  const [name, id] = hash.replace('#', '').split('/');
  const section = SECTIONS.includes(name) ? name : 'about';

  if (section !== 'projects') return { section, project: null };

  return { section, project: PROJECTS.includes(id) ? id : 'nvip' };
}

// ('projects', 'ssa') -> '#projects/ssa'
function buildHash(section, project) {
  return project ? `#${section}/${project}` : `#${section}`;
}

// Lets Mocha load this file; the browser skips this line.
if (typeof module !== 'undefined') module.exports = { parseHash, buildHash };