const { expect } = require('chai');
const { parseHash, buildHash } = require('../js/routing');

describe('parseHash', () => {
  it('opens NVIP when the address is just #projects', () => {
    expect(parseHash('#projects')).to.deep.equal({ section: 'projects', project: 'nvip' });
  });

  it('opens the named section', () => {
    expect(parseHash('#cv')).to.deep.equal({ section: 'cv', project: null });
  });

  it('opens the named project', () => {
    expect(parseHash('#projects/smart-dashboard')).to.deep.equal({ section: 'projects', project: 'smart-dashboard' });
  });

  it('falls back to NVIP for an unknown project', () => {
    expect(parseHash('#projects/nothing')).to.deep.equal({ section: 'projects', project: 'nvip' });
  });

  it('falls back to About for an empty or unknown address', () => {
    for (const hash of ['', '#nothing', '#toString']) {
      expect(parseHash(hash)).to.deep.equal({ section: 'about', project: null });
    }
  });
});

describe('buildHash', () => {
  it('builds a section address', () => {
    expect(buildHash('skills')).to.equal('#skills');
  });

  it('builds a project address', () => {
    expect(buildHash('projects', 'ssa')).to.equal('#projects/ssa');
  });
});