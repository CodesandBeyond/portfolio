// Replace the sample project data with your own logo designs.
const projects = [
    { name: 'Peach & Petal', category: 'Food & drink', type: 'Dessert café', background: '#ffffff', color: '#863e37', image: 'images/peach-and-petal-logo.png', concept: 'A peach and floral-inspired identity concept.',},
    { name: 'Brightside Pediatrics', category: 'Healthcare', type: 'Sample brand concept', background: '#ffffff', color: '#f4e9cc', image: 'images/brightside-pediatrics-logo.png', concept: 'An elegant identity exploring light and refined typography.'},
    { name: 'Doodle Den', category: 'Children', type: 'Children’s art studio', background: '#ffffff', color: '#425b49', image: 'images/doodle-den-logo.png', concept: 'A playful identity inspired by drawing and creative discovery.'},
    { name: 'PixelForge', category: 'Technology', type: 'Game development studio', background: '#ffffff', color: '#38345f', image: 'images/pixelforge-logo.png', concept: 'A digital identity concept inspired by pixel art and craftsmanship.' },
    { name: 'Little Sprout', category: 'Children', type: "Children's clothing brand concept", background: '#ffffff', color: '#36583d', image: 'images/little-sprout-logo.png', concept: 'A friendly visual direction inspired by growth.' },
    { name: 'CloudNest', category: 'Technology', type: 'Cloud Storage brand concept', background: '#ffffff', color: '#694b39', image: 'images/cloudnest-logo.png', concept: 'A warm and understated lifestyle identity.'},
    { name: 'Élan Fragrance', category: 'Lifestyle', type: 'Fragrance company brand concept', background: '#ffffff', color: '#694b39', image: 'images/élan-fragrance-logo.png', concept: 'Refined custom serif typography.' },
    { name: 'Whisk & Willow', category: 'Food & Drink', type: 'Bakery brand concept', background: '#ffffff', color: '#694b39', image: 'images/whisk-and-willow-logo.png', concept: 'A whisk with botanical elements.'},
    { name: 'Solenne Jewelry', category: 'Lifestyle', type: 'Jewelry brand concept', background: '#ffffff', color: '#694b39', image: 'images/solenne-jewelry-logo.png', concept: 'A gemstone and nature incorporated into the letter S.'},
    { name: 'CipherCore Cybersecurity', category: 'Technology', type: 'Cybersecurity brand concept', background: '#ffffff', color: '#694b39', image: 'images/ciphercore-logo.png', concept: 'A modern identity for a cybersecurity company.'},
    { name: 'Stillwater', category: 'Skincare', type: 'Skincare brand concept', background: '#ffffff', color: '#694b39', image: 'images/stillwater-logo.png', concept: 'A clean and minimalist identity for a skincare brand.'},
    { name: 'Form and Function', category: 'Architecture', type: 'Architectural brand concept', background: '#ffffff', color: '#694b39', image: 'images/form-and-function-logo.png', concept: 'A modern identity for an architectural firm.' }
];
const gallery = document.querySelector('#gallery');
const filters = document.querySelector('#filters');
const dialog = document.querySelector('#project-dialog');
function node(tag, className, text) { const el = document.createElement(tag); if (className) el.className = className; if (text) el.textContent = text; return el; }
function artwork(project) { const art = node('div', 'art'); art.style.background = project.background; art.style.color = project.color; const sample = node('div', 'sample', project.name); sample.append(node('small', '', 'LOGO IMAGE PLACEHOLDER')); art.append(sample); if (project.image) { const img = node('img'); img.src = project.image; img.alt = project.name + ' logo'; img.loading = 'lazy'; img.addEventListener('load', () => sample.hidden = true); img.addEventListener('error', () => img.remove()); art.append(img); } return art; }
function openProject(project) { const content = document.querySelector('#project-content'); content.replaceChildren(); const title = node('h2', '', project.name); title.id = 'project-title'; content.append(node('div', 'eyebrow', project.type), title, artwork(project), node('h3', '', 'Brand concept'), node('p', '', project.concept)); dialog.showModal(); }
function render(category) { gallery.replaceChildren(); projects.filter(p => category === 'All work' || p.category === category).forEach(p => { const button = node('button', 'project'); button.type = 'button'; button.append(artwork(p)); const info = node('div', 'project-info'); const details = node('div'); details.append(node('strong', '', p.name), node('small', '', p.type)); info.append(details, node('span', '', '↗')); button.append(info); button.addEventListener('click', () => openProject(p)); gallery.append(button); }); }
['All work', ...new Set(projects.map(p => p.category))].forEach(category => { const button = node('button', '', category); button.type = 'button'; button.setAttribute('aria-pressed', String(category === 'All work')); button.addEventListener('click', () => { filters.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === button))); render(category); }); filters.append(button); });
dialog.querySelector('.close').addEventListener('click', () => dialog.close()); dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); }); document.querySelector('#year').textContent = new Date().getFullYear(); render('All work');

// Submit inquiries without opening a mail application.
const contactForm = document.querySelector('#contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        const status = document.querySelector('#form-status');
        const submitButton = contactForm.querySelector('button[type="submit"]');
        if (contactForm.action.includes('YOUR_FORM_ID')) {
            status.textContent = 'The contact form is not configured yet. Please try again later.';
            return;
        }
        submitButton.disabled = true;
        status.textContent = 'Sending your inquiry…';
        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: { Accept: 'application/json' }
            });
            if (!response.ok) throw new Error('Submission failed');
            contactForm.reset();
            status.textContent = 'Thank you! Your inquiry has been sent.';
        } catch (error) {
            status.textContent = 'Your inquiry could not be sent. Please try again.';
        } finally {
            submitButton.disabled = false;
        }
    });
}

