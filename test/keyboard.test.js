
const { expect } = require('chai');
const { handleKey, makeFocusable } = require('../js/keyboard');

const fakeElement = (className) => {
  const element = {
    clicks: 0,
    events: [],
    attributes: {},
    matches: (selector) => selector.split(', ').includes(`.${className}`),
    click: () => { element.clicks += 1; },
    dispatchEvent: (event) => { element.events.push(event.type); },
    setAttribute: (name, value) => { element.attributes[name] = value; },
  };
  return element;
};

const press = (key, target) => ({ key, target, preventDefault: () => {} });
const viewer = (display) => ({ style: { display } });

describe('keyboard support for screenshots', () => {
  it('lets Tab reach an element and announces it as a button', () => {
    const image = fakeElement('project-screenshot');
    makeFocusable([image]);
    expect(image.attributes).to.deep.equal({ tabindex: '0', role: 'button' });
  });

  it('opens the full-screen viewer with Enter or Space', () => {
    const image = fakeElement('project-screenshot');
    handleKey(press('Enter', image), viewer('none'));
    handleKey(press(' ', image), viewer('none'));
    expect(image.events).to.deep.equal(['dblclick', 'dblclick']);
  });

  it('presses the close button with Enter', () => {
    const close = fakeElement('lightbox-close');
    handleKey(press('Enter', close), viewer('flex'));
    expect(close.clicks).to.equal(1);
  });

  it('leaves other buttons and links alone', () => {
    const button = fakeElement('project-link');
    handleKey(press('Enter', button), viewer('none'));
    expect(button.clicks).to.equal(0);
    expect(button.events).to.deep.equal([]);
  });

  it('closes the viewer with Escape', () => {
    const lightbox = viewer('flex');
    handleKey(press('Escape', fakeElement('lightbox-close')), lightbox);
    expect(lightbox.style.display).to.equal('none');
  });
});