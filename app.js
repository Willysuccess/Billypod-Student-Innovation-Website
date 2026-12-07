const SITE = 'Billypod Student Innovation';
const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfXNBETbGx03anDU0UwuU4ys4B52c20sxz7inK8WeYlgBZtMg/viewform?usp=embed_googleplus';
const FORM_LINK = 'https://docs.google.com/forms/d/e/1FAIpQLSfXNBETbGx03anDU0UwuU4ys4B52c20sxz7inK8WeYlgBZtMg/viewform?usp=dialog';

const projects = [
  { id: 'marker', name: 'The marker, rethought', technique: 'Subtraction → Replacement', kind: 'subtraction', image: '/images/exercises/marker-capless-concept.webp', existing: 'A marker uses a separate cover to protect its nib.', question: 'If the separate cover is removed, how might the nib still be protected?', idea: 'Guided by the innovation instructor through Subtraction, students developed the idea of a retractable tip—moving in for storage and out for writing.', value: 'Keep the protective function while changing how it is achieved.', status: 'Student-generated concept · not built or tested' },
  { id: 'headphones', name: 'Sound-focus classroom headphones', technique: 'Multiplication', kind: 'multiplication', image: '/images/exercises/sound-focus-headphones.webp', existing: 'A classroom headphone has a control element in its ear cup.', question: 'What possibilities emerge if that element is duplicated and each copy given a different role?', idea: 'With their instructor guiding Multiplication, students explore separate functions for focus/noise reduction and a quiet help signal.', value: 'Support concentration while offering a discreet way to ask for help.', status: 'Guided student exploration · concept only' },
  { id: 'notebook', name: 'Quizfold notebook', technique: 'Multiplication', kind: 'multiplication', image: '/images/exercises/quizfold-notebook.webp', existing: 'A notebook provides a surface for writing.', question: 'Could a second writing surface become a fold-up question flap?', idea: 'In an instructor-guided Multiplication exercise, students explore writing a prompt on a flap, covering the answer and self-testing.', value: 'Turn the familiar notebook into a simple active-recall aid.', status: 'Guided student exploration · concept only' },
  { id: 'blender', name: 'Silent-blend cover', technique: 'Subtraction', kind: 'subtraction', image: '/images/exercises/silent-blend-cover.webp', existing: 'A blender uses a separate conventional lid.', question: 'If that lid is subtracted, how could its role be integrated?', idea: 'With the innovation instructor guiding Subtraction, students explore a hinged, integrated self-sealing cover in place of the separate lid.', value: 'Reconsider the lid’s function through a more integrated arrangement.', status: 'Guided student exploration · concept only' },
];

const schools = [
  { key: 'timi', name: 'Timi Comprehensive College', photo: '/images/schools/timi-classroom-01.webp', alt: 'An instructor guiding students through an innovation exercise at Timi Comprehensive College', note: 'Students work through a practical classroom exercise.' },
  { key: 'childs-will', name: 'Child’s Will High School', photo: '/images/schools/childs-will-classroom-01.webp', alt: 'An instructor presenting to students at Child’s Will High School', note: 'Classroom photographs and an outreach workshop recording are available.' },
  { key: 'vic-mercy', name: 'Vic-Mercy College', photo: '/images/schools/vic-mercy-classroom-01.webp', alt: 'Students learning with an instructor at Vic-Mercy College', note: 'Classroom photographs and an outreach workshop recording are available.' },
  { key: 'alison', name: 'Alison High School', photo: '/images/schools/other-classroom-01.webp', alt: 'Students gathered for a classroom learning session at Alison High School', note: 'Classroom photographs from Alison High School.' },
];
const photos = [
  { src: '/images/schools/timi-classroom-01.webp', alt: 'An instructor guiding students at Timi Comprehensive College', caption: 'A guided classroom exercise · Timi Comprehensive College', school: 'timi' },
  { src: '/images/schools/timi-classroom-02.webp', alt: 'Students taking part in a practical session at Timi Comprehensive College', caption: 'Students working through an idea · Timi Comprehensive College', school: 'timi' },
  { src: '/images/schools/childs-will-classroom-01.webp', alt: 'An instructor explaining a classroom concept at Child’s Will High School', caption: 'Exploring a concept together · Child’s Will High School', school: 'childs-will' },
  { src: '/images/schools/childs-will-classroom-02.webp', alt: 'Students listening and writing during a classroom session at Child’s Will High School', caption: 'Listening, thinking, recording · Child’s Will High School', school: 'childs-will' },
  { src: '/images/schools/vic-mercy-classroom-01.webp', alt: 'Students learning with an instructor at Vic-Mercy College', caption: 'A classroom discussion · Vic-Mercy College', school: 'vic-mercy' },
  { src: '/images/schools/vic-mercy-classroom-02.webp', alt: 'Students taking part in a classroom session at Vic-Mercy College', caption: 'Learning in the classroom · Vic-Mercy College', school: 'vic-mercy' },
  { src: '/images/schools/other-classroom-01.webp', alt: 'Students gathered for a classroom session at Alison High School', caption: 'A classroom learning session · Alison High School', school: 'alison' },
  { src: '/images/schools/other-classroom-02.webp', alt: 'Notes on a classroom board at Alison High School', caption: 'Notes from a learning session · Alison High School', school: 'alison' },
];
const workshops = [
  { src: '/media/outreach/outreach-session-01.mp4', poster: '/images/schools/classroom-photo-03.webp', title: 'A guided innovation workshop', detail: 'Outreach-session documentation · not a testimonial' },
  { src: '/media/outreach/outreach-session-02.mp4', poster: '/images/schools/classroom-photo-06.webp', title: 'A practical innovation session', detail: 'Outreach-session documentation · not a testimonial' },
];

const aliases = {
  '/innovation': '/', '/innovation/approach': '/', '/innovation/showcase': '/projects',
  '/innovation/resources': '/projects', '/innovation/impact': '/schools',
  '/innovation/schools': '/schools', '/innovation/classroom-experience': '/media',
  '/innovation/get-involved': '/get-involved', '/technology-education': '/',
};
const pathBeforeAlias = window.location.pathname.replace(/\/$/, '') || '/';
const aliasTarget = aliases[pathBeforeAlias];
const currentPath = aliasTarget || pathBeforeAlias;
if (aliasTarget) history.replaceState(null, '', `${aliasTarget}${window.location.search}${window.location.hash}`);
const page = document.querySelector('#main');
const pageRenderers = { '/': renderHome, '/projects': renderProjects, '/schools': renderSchools, '/media': renderMedia, '/get-involved': renderGetInvolved };
const pageTitles = { '/': 'Practical innovation education', '/projects': 'Student projects and guided explorations', '/schools': 'Schools reached', '/media': 'Programme media archive', '/get-involved': 'Partner with Billypod' };
page.innerHTML = pageRenderers[currentPath] ? pageRenderers[currentPath]() : renderNotFound();
document.title = `${pageTitles[currentPath] || 'Page not found'} | ${SITE}`;
document.querySelector('meta[name="description"]')?.setAttribute('content', currentPath === '/' ? 'Billypod teaches practical innovation: students examine what exists, discover opportunities and develop ideas that create value.' : `${pageTitles[currentPath] || 'Explore'} with Billypod Student Innovation.`);
setActiveNavigation(currentPath);
renderFooter();
setupNavigation();
setupObjectLab();
setupProjectFilters();
setupMediaArchive();

function renderHome() {
  return `
    <section class="story-hero" aria-labelledby="hero-title">
      <div class="story-hero-copy"><span class="eyebrow">Billypod Education Foundation · Student Innovation</span><p class="story-overline">Practical innovation education</p><h1 id="hero-title">Don’t just use<br />what’s there.<br /><em>Rethink what’s possible.</em></h1><p class="story-lead">We teach students to examine existing products, services and systems, discover opportunities and develop ideas that create value.</p><div class="hero-actions"><a class="button button-light" href="/projects">Explore student projects <span aria-hidden="true">↗</span></a><a class="quiet-link" href="#how-it-works">Discover the programme <span aria-hidden="true">↓</span></a></div><span class="hero-footnote">Look closely. Ask better questions. Make room for a new idea.</span></div>
      <div class="story-hero-art"><div class="art-caption"><span>AN OBJECT, EXAMINED</span><span>FIELD NOTE 01</span></div>${objectLab()}<p class="art-note">A learning concept, not a finished product.</p></div>
      <div class="hero-rail"><span>Learn to see differently</span><span aria-hidden="true">01 / 04</span></div>
    </section>
    <section class="idea-section" id="how-it-works"><div class="wrap idea-grid"><div><span class="eyebrow">A different way to learn</span><h2>Innovation can begin<br />with something <em>familiar.</em></h2></div><div class="idea-copy"><p class="idea-statement">Innovation doesn’t always begin with inventing something new. Sometimes it begins with seeing something familiar differently.</p><p>Students investigate how existing products and systems work, notice what each part contributes, and use structured techniques to imagine what else they could do.</p><a class="text-link" href="/projects">See student explorations <span aria-hidden="true">↗</span></a></div></div></section>
    <section class="learning-section"><div class="wrap"><div class="section-head"><div><span class="eyebrow">A guided, practical experience</span><h2>From looking closely<br />to a possibility.</h2></div><p>The student does the exploring. The innovation instructor introduces and guides the method.</p></div><ol class="learning-steps"><li><span>01</span><h3>Examine</h3><p>Start with a product, service or process students already know.</p></li><li><span>02</span><h3>Understand</h3><p>Notice its structure, parts and the functions they perform.</p></li><li><span>03</span><h3>Find an opening</h3><p>Ask what could change, improve or serve a different purpose.</p></li><li><span>04</span><h3>Develop an idea</h3><p>Use a structured technique to explore a useful new possibility.</p></li></ol></div></section>
    <section class="featured-projects"><div class="wrap"><div class="section-head"><div><span class="eyebrow">Student-generated possibilities</span><h2>Everyday things.<br /><em>Another way forward.</em></h2></div><a class="text-link" href="/projects">Explore all four projects <span aria-hidden="true">↗</span></a></div><div class="project-preview-grid">${projects.slice(0, 3).map(projectCard).join('')}</div><p class="concept-note">These are instructor-guided student explorations and ideas—not claims of completed or tested products.</p></div></section>
    ${renderReach()}
    <section class="schools-preview"><div class="wrap"><div class="section-head"><div><span class="eyebrow">Four school communities</span><h2>Learning happens<br /><em>in real places.</em></h2></div><a class="text-link" href="/schools">Meet the schools <span aria-hidden="true">↗</span></a></div><div class="school-ribbon">${schools.map((school) => `<a class="school-ribbon-item" href="/schools"><img src="${school.photo}" alt="${school.alt}" loading="lazy"><span>${school.name}</span></a>`).join('')}</div><p class="location-note">Surulere, Lagos State, Nigeria</p></div></section>
    <section class="voices-note"><div class="wrap voices-layout"><span class="voices-mark" aria-hidden="true">“</span><div><span class="eyebrow">Hear from the experience</span><h2>Real student and school voices are on the way.</h2><p>Testimonials are being prepared. The media archive currently contains workshop documentation—not testimonial recordings.</p></div><a class="button button-outline" href="/media">Explore programme media <span aria-hidden="true">↗</span></a></div></section>
    ${renderInvitation()}
  `;
}

function objectLab() {
  return `<div class="object-lab" data-object-lab>
    <div class="object-stage">
      <svg class="marker-diagram" viewBox="0 0 560 390" role="img" aria-labelledby="marker-title marker-desc">
        <title id="marker-title">A marker examined through innovation</title><desc id="marker-desc">An original marker with a separate protective cap transforms into a concept with a retractable nib.</desc>
        <path class="diagram-guide" d="M54 306H512M96 74V328" />
        <text class="diagram-label" x="55" y="350">EXISTING OBJECT</text>
        <g class="marker-group">
          <path class="marker-shadow" d="M151 278h243" />
          <rect class="marker-body" x="147" y="136" width="256" height="104" rx="7" />
          <path class="marker-end" d="M147 153q0-17 17-17h36v104h-36q-17 0-17-17z" />
          <path class="marker-nib" d="M147 171h-50v34h50" />
          <path class="marker-tip" d="M97 171l-21 17 21 17" />
          <rect class="marker-band" x="197" y="136" width="9" height="104" />
          <text class="marker-word" x="236" y="198">BILLYPOD / FIELD STUDY</text>
          <g class="marker-cap"><rect x="414" y="148" width="93" height="80" rx="7"/><path d="M430 148v80M492 165h15"/></g>
          <g class="idea-nib"><path d="M147 171h-46v34h46"/><path d="M101 171l-22 17 22 17"/><path d="M125 169v38"/></g>
          <g class="idea-button"><circle cx="175" cy="126" r="8"/><path d="M175 112v-12"/></g>
        </g>
        <g class="diagram-callouts"><path d="M180 114L141 83H84"/><circle cx="180" cy="114" r="3"/><text x="84" y="74">NIB</text><path d="M458 140l24-32h43"/><circle cx="458" cy="140" r="3"/><text x="476" y="96">SEPARATE COVER</text><path d="M303 246v33h94"/><circle cx="303" cy="246" r="3"/><text x="400" y="283">BODY</text></g>
      </svg>
      <span class="object-stage-index" data-object-index aria-hidden="true">01 / 04</span>
    </div>
    <div class="object-story" id="object-panel" role="tabpanel" aria-labelledby="object-tab-0" aria-live="polite"><p class="object-stage-name" data-object-name>Start with the familiar</p><h3 data-object-title>A marker has a cover.</h3><p data-object-copy>First, notice the existing arrangement: a separate cap protects the writing nib.</p><div class="object-question" data-object-question><span>ASK</span><strong>What does each part do?</strong></div></div>
    <div class="object-controls" role="tablist" aria-label="Explore the marker transformation">
      ${['Examine','Notice function','Subtract','Reimagine'].map((label,i)=>`<button id="object-tab-${i}" type="button" role="tab" aria-selected="${i===0}" aria-controls="object-panel" tabindex="${i===0?0:-1}" data-object-step="${i}"><span>0${i+1}</span>${label}</button>`).join('')}
    </div>
  </div>`;
}

function renderProjects() {
  return `<section class="interior-hero project-hero"><div class="wrap"><span class="eyebrow">Projects · guided student explorations</span><h1>Start with the familiar.<br /><em>Ask what could change.</em></h1><p class="story-lead">Students investigate existing things and use innovation techniques with their instructor’s guidance. These examples describe ideas developed through learning—not verified products.</p></div></section>
  <section class="projects-library"><div class="wrap"><div class="project-intro"><div><span class="eyebrow">Four explorations</span><h2>Possibility is a practice.</h2></div><p>Each story begins with something that exists, then follows a student question into a proposed idea.</p></div><div class="project-filters" role="group" aria-label="Filter projects by technique"><button type="button" aria-pressed="true" data-project-filter="all">All projects</button><button type="button" aria-pressed="false" data-project-filter="subtraction">Subtraction</button><button type="button" aria-pressed="false" data-project-filter="multiplication">Multiplication</button></div><div class="project-story-list">${projects.map((project,i)=>`<article class="project-story" data-project-kind="${project.kind}"><figure><img src="${project.image}" alt="Concept illustration for ${project.name}" loading="lazy"><figcaption>${project.status}</figcaption></figure><div class="project-story-copy"><span class="project-count">EXPLORATION 0${i+1} · ${project.technique}</span><h2>${project.name}</h2><dl><div><dt>What exists</dt><dd>${project.existing}</dd></div><div><dt>Student question</dt><dd>${project.question}</dd></div><div><dt>Idea students explored</dt><dd>${project.idea}</dd></div><div><dt>Opportunity</dt><dd>${project.value}</dd></div></dl></div></article>`).join('')}</div><p class="concept-note">A concept is an idea. It is not evidence of a built prototype or tested solution.</p></div></section>${renderInvitation()}`;
}

function renderSchools() {
  return `<section class="interior-hero schools-hero"><div class="wrap"><span class="eyebrow">Schools · programme reach</span><h1>Four schools.<br /><em>One shared starting point.</em></h1><p class="story-lead">Students in four school communities have taken part in Billypod Student Innovation. Each engagement is documented through the materials available; no identical activities or outcomes are implied.</p></div></section>${renderReach()}<section class="school-directory"><div class="wrap"><div class="section-head"><div><span class="eyebrow">In the classroom</span><h2>People, places<br /><em>and new questions.</em></h2></div><p>Confirmed location: Surulere, Lagos State, Nigeria.</p></div><div class="school-profile-grid">${schools.map((school,i)=>`<article class="school-profile"><a href="/media" aria-label="View programme media for ${school.name}"><img src="${school.photo}" alt="${school.alt}" loading="lazy"><span class="school-index">0${i+1}</span></a><div><span class="eyebrow">School community</span><h2>${school.name}</h2><p>${school.note}</p><a class="text-link" href="/media">Explore the media archive <span aria-hidden="true">↗</span></a></div></article>`).join('')}</div></div></section>${renderInvitation()}`;
}

function renderMedia() {
  return `<section class="interior-hero media-hero"><div class="wrap"><span class="eyebrow">Media · programme archive</span><h1>Learning, as it<br /><em>happens.</em></h1><p class="story-lead">A curated look at authentic classroom photographs and outreach workshops from Billypod Student Innovation.</p></div></section><section class="media-archive"><div class="wrap"><div class="media-topline"><div><span class="eyebrow">Explore the archive</span><h2>Real programme documentation.</h2></div><div class="media-filters" role="group" aria-label="Filter media"><button type="button" data-media-filter="all" aria-pressed="true">All</button><button type="button" data-media-filter="photos" aria-pressed="false">Photos</button><button type="button" data-media-filter="workshops" aria-pressed="false">Workshops</button><button type="button" data-media-filter="student-voices" aria-pressed="false">Student Voices</button><button type="button" data-media-filter="school-voices" aria-pressed="false">School Voices</button></div></div><div class="media-grid" data-media-grid>${photos.map((photo,i)=>`<button class="media-photo" type="button" data-media-type="photos" data-media-index="${i}" aria-label="View photograph: ${photo.caption}"><img src="${photo.src}" alt="${photo.alt}" loading="lazy"><span>${photo.caption}</span></button>`).join('')}${workshops.map((video,i)=>`<article class="media-video" data-media-type="workshops"><button type="button" class="video-open" data-video-index="${i}" aria-label="Play ${video.title}"><img src="${video.poster}" alt="" loading="lazy"><span class="play-mark" aria-hidden="true">▶</span><span class="video-label">${video.title}</span></button><p>${video.detail}</p></article>`).join('')}</div><div class="media-empty" data-media-empty hidden></div><p class="media-integrity">Testimonials are being prepared. Workshop footage is not presented as student or school-management testimony.</p></div></section><dialog class="media-lightbox" aria-label="Photograph viewer"><button type="button" data-dialog-close class="dialog-close" aria-label="Close viewer">×</button><button type="button" data-photo-prev class="dialog-arrow" aria-label="Previous photograph">←</button><figure><img data-lightbox-image alt=""><figcaption data-lightbox-caption></figcaption></figure><button type="button" data-photo-next class="dialog-arrow" aria-label="Next photograph">→</button></dialog><dialog class="media-video-dialog" aria-label="Workshop video viewer"><button type="button" data-video-close class="dialog-close" aria-label="Close video">×</button><video controls playsinline preload="none" data-dialog-video></video><p data-video-caption></p></dialog>`;
}

function renderGetInvolved() {
  return `<section class="interior-hero involved-hero"><div class="wrap"><span class="eyebrow">Get involved · build what comes next</span><h1>Help more students<br /><em>learn to create.</em></h1><p class="story-lead">If you are a school, educator, partner, volunteer or organisation interested in supporting practical innovation education, let’s start a conversation.</p><a class="button button-light" href="#contact-form">Partner with us <span aria-hidden="true">↓</span></a></div></section><section class="involved-details" id="contact-form"><div class="wrap involved-layout"><div><span class="eyebrow">Tell us about your interest</span><h2>Good work grows<br />through <em>partnership.</em></h2><p>Share a few details using the form. If the embedded form does not appear, open it directly in Google Forms.</p><a class="text-link" href="${FORM_LINK}" target="_blank" rel="noopener noreferrer">Open the form in Google Forms <span aria-hidden="true">↗</span></a></div><iframe title="Billypod partnership and sponsorship form" src="${FORM}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div></section>`;
}

function projectCard(project) {
  return `<article class="project-preview"><img src="${project.image}" alt="Concept illustration: ${project.name}" loading="lazy"><div><span class="project-count">${project.technique}</span><h3>${project.name}</h3><p>${project.question}</p><span class="concept-badge">Concept exploration</span></div></article>`;
}
function renderReach() {
  return `<section class="reach-section" aria-label="Confirmed programme reach"><div class="wrap reach-inner"><div class="reach-intro"><span class="eyebrow">The work, so far</span><h2>A grounded beginning.</h2></div><div class="reach-number"><strong>120</strong><span>students reached</span></div><div class="reach-number"><strong>4</strong><span>schools reached</span></div><div class="reach-number"><strong>1</strong><span>local government area<br>Surulere, Lagos, Nigeria</span></div></div></section>`;
}
function renderInvitation() {
  return `<section class="invite-band"><div class="wrap invite-layout"><div><span class="eyebrow">For schools, educators and partners</span><h2>Make room for<br /><em>what students can create.</em></h2></div><a class="button button-light" href="/get-involved">Partner with us <span aria-hidden="true">↗</span></a></div></section>`;
}
function renderNotFound() { return `<section class="interior-hero"><div class="wrap"><span class="eyebrow">404 · Not found</span><h1>This path isn’t<br /><em>here yet.</em></h1><a class="button" href="/">Return to Billypod <span aria-hidden="true">↗</span></a></div></section>`; }

function setActiveNavigation(path) {
  document.querySelectorAll('[data-route]').forEach((link) => {
    if (link.dataset.route === path) link.setAttribute('aria-current','page'); else link.removeAttribute('aria-current');
  });
}
function renderFooter() {
  const footer = document.querySelector('#footer');
  if (!footer) return;
  footer.innerHTML = `<div class="wrap footer-inner"><a class="footer-brand" href="/" aria-label="Billypod Student Innovation home"><img src="/images/billypod-emblem.jpg" alt="" loading="lazy"><span><strong>BILLYPOD</strong><small>STUDENT INNOVATION</small></span></a><p>Students can learn to see the world differently, rethink what exists and develop the capacity to create value.</p><nav aria-label="Footer navigation"><a href="/projects">Projects</a><a href="/schools">Schools</a><a href="/media">Media</a><a href="/get-involved">Get Involved</a></nav><div class="footer-base"><span>Building Human Flourishing Solutions</span><span>Surulere · Lagos · Nigeria</span><a href="https://www.instagram.com/billypodeducationfoundation/" target="_blank" rel="noopener noreferrer">Billypod Education Foundation ↗</a></div></div>`;
}
function setupNavigation() {
  const toggle=document.querySelector('.menu-toggle'), nav=document.querySelector('#primary-nav'); if(!toggle||!nav)return;
  toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close menu':'Open menu');nav.classList.toggle('is-open',open);});
  nav.addEventListener('click',(event)=>{if(!event.target.closest('a'))return;nav.classList.remove('is-open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu');});
  document.addEventListener('keydown',(event)=>{if(event.key==='Escape'){nav.classList.remove('is-open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu');}});
}
function setupObjectLab() {
  const lab=document.querySelector('[data-object-lab]');if(!lab)return;
  const stages=[
    ['Start with the familiar','A marker has a cover.','First, notice the existing arrangement: a separate cap protects the writing nib.','What are we starting with?'],
    ['Notice what each part does','The cover protects the nib.','The cap is separate from the marker body, but it serves a clear purpose between uses.','Which function matters?'],
    ['Apply Subtraction','What if the cap were removed?','With the instructor guiding the Subtraction algorithm, students consider what changes when the separate cover is removed.','How could protection remain?'],
    ['Develop a possibility','Let the nib move in and out.','Students proposed a retractable tip: in for storage, out for writing. This is a concept illustration—not a claim of a product built or tested.','What else becomes possible?'],
  ];
  const buttons=[...lab.querySelectorAll('[data-object-step]')];
  const update=(index,focus=false)=>{const [name,title,copy,question]=stages[index];lab.dataset.stage=String(index);lab.querySelector('[data-object-index]').textContent=`0${index+1} / 04`;lab.querySelector('[data-object-name]').textContent=name;lab.querySelector('[data-object-title]').textContent=title;lab.querySelector('[data-object-copy]').textContent=copy;lab.querySelector('[data-object-question] strong').textContent=question;lab.querySelector('#object-panel').setAttribute('aria-labelledby',`object-tab-${index}`);buttons.forEach((b,i)=>{b.setAttribute('aria-selected',String(i===index));b.tabIndex=i===index?0:-1;});if(focus)buttons[index].focus();};
  buttons.forEach((button,i)=>button.addEventListener('click',()=>update(i)));
  lab.querySelector('[role="tablist"]').addEventListener('keydown',(event)=>{const i=buttons.indexOf(document.activeElement);if(i<0)return;let next=i;if(event.key==='ArrowRight')next=(i+1)%buttons.length;else if(event.key==='ArrowLeft')next=(i-1+buttons.length)%buttons.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=buttons.length-1;else return;event.preventDefault();update(next,true);});
}
function setupProjectFilters() {
  const buttons=[...document.querySelectorAll('[data-project-filter]')];if(!buttons.length)return;
  const items=[...document.querySelectorAll('[data-project-kind]')];buttons.forEach((button)=>button.addEventListener('click',()=>{const filter=button.dataset.projectFilter;buttons.forEach((b)=>b.setAttribute('aria-pressed',String(b===button)));items.forEach((item)=>{item.hidden=filter!=='all'&&item.dataset.projectKind!==filter;});}));
}
function setupMediaArchive() {
  const grid=document.querySelector('[data-media-grid]');if(!grid)return;
  const filters=[...document.querySelectorAll('[data-media-filter]')], items=[...grid.children], empty=document.querySelector('[data-media-empty]');
  const photoDialog=document.querySelector('.media-lightbox'), lightboxImage=photoDialog.querySelector('[data-lightbox-image]'), lightboxCaption=photoDialog.querySelector('[data-lightbox-caption]');let visiblePhotos=photos.map((_,i)=>i),active=0;
  const showPhoto=(index)=>{active=(index+visiblePhotos.length)%visiblePhotos.length;const photo=photos[visiblePhotos[active]];lightboxImage.src=photo.src;lightboxImage.alt=photo.alt;lightboxCaption.textContent=photo.caption;};
  const apply=(filter)=>{let count=0;items.forEach((item)=>{const type=item.dataset.mediaType;const match=filter==='all'||filter===type;item.hidden=!match;if(match)count++;});filters.forEach((button)=>button.setAttribute('aria-pressed',String(button.dataset.mediaFilter===filter)));visiblePhotos=photos.map((_,i)=>i).filter((i)=>{const tile=grid.querySelector(`[data-media-index="${i}"]`);return tile&&!tile.hidden;});empty.hidden=count>0;if(filter==='student-voices')empty.textContent='Student testimonial recordings are being prepared; none are published yet.';else if(filter==='school-voices')empty.textContent='School-management testimonial recordings are being prepared; none are published yet.';else empty.textContent='No media is available in this category yet.';};
  filters.forEach((button)=>button.addEventListener('click',()=>apply(button.dataset.mediaFilter)));
  grid.querySelectorAll('[data-media-index]').forEach((button)=>button.addEventListener('click',()=>{const index=visiblePhotos.indexOf(Number(button.dataset.mediaIndex));showPhoto(index<0?0:index);photoDialog.showModal();}));
  photoDialog.querySelector('[data-dialog-close]').addEventListener('click',()=>photoDialog.close());photoDialog.querySelector('[data-photo-prev]').addEventListener('click',()=>showPhoto(active-1));photoDialog.querySelector('[data-photo-next]').addEventListener('click',()=>showPhoto(active+1));
  photoDialog.addEventListener('keydown',(event)=>{if(event.key==='ArrowLeft'){event.preventDefault();showPhoto(active-1);}if(event.key==='ArrowRight'){event.preventDefault();showPhoto(active+1);}});
  photoDialog.addEventListener('click',(event)=>{if(event.target===photoDialog)photoDialog.close();});
  const videoDialog=document.querySelector('.media-video-dialog'),video=videoDialog.querySelector('[data-dialog-video]');
  grid.querySelectorAll('[data-video-index]').forEach((button)=>button.addEventListener('click',()=>{const item=workshops[Number(button.dataset.videoIndex)];video.src=item.src;video.poster=item.poster;videoDialog.querySelector('[data-video-caption]').textContent=`${item.title} · ${item.detail}`;videoDialog.showModal();video.play().catch(()=>{});}));
  const closeVideo=()=>{video.pause();video.removeAttribute('src');video.load();videoDialog.close();};videoDialog.querySelector('[data-video-close]').addEventListener('click',closeVideo);videoDialog.addEventListener('click',(event)=>{if(event.target===videoDialog)closeVideo();});videoDialog.addEventListener('close',()=>{video.pause();video.removeAttribute('src');video.load();});
}
