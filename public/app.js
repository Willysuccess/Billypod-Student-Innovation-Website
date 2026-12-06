const PROGRAMME = 'Billypod Student Innovation';
const PURPOSE = 'Building Human Flourishing Solutions';
const PARTNERSHIP_FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfXNBETbGx03anDU0UwuU4ys4B52c20sxz7inK8WeYlgBZtMg/viewform?usp=embed_googleplus';
const PARTNERSHIP_FORM_LINK = 'https://docs.google.com/forms/d/e/1FAIpQLSfXNBETbGx03anDU0UwuU4ys4B52c20sxz7inK8WeYlgBZtMg/viewform?usp=dialog';

const routes = {
  '/': renderPortal,
  '/innovation': renderInnovation,
  '/technology-education': renderTechnology,
  '/innovation/approach': renderApproach,
  '/innovation/showcase': renderShowcase,
  '/innovation/resources': renderResources,
  '/innovation/impact': renderImpact,
  '/innovation/schools': renderSchools,
  '/innovation/classroom-experience': renderClassroomExperience,
  '/innovation/get-involved': renderGetInvolved,
};

const titles = {
  '/': PURPOSE,
  '/innovation': 'Innovation',
  '/technology-education': 'Technology Education',
  '/innovation/approach': 'Our Approach',
  '/innovation/showcase': 'Innovation Exercises',
  '/innovation/resources': 'Resources',
  '/innovation/impact': 'Programme Reach',
  '/innovation/schools': 'Schools',
  '/innovation/classroom-experience': 'Classroom Experience',
  '/innovation/get-involved': 'Partnership & Sponsorship',
};

const examples = [
  {
    name: 'Capless self-sealing whiteboard marker',
    technique: 'Subtraction → Replacement',
    copy: 'Remove the separate cap, then investigate how its protective function might be preserved.',
    startingPoint: 'A separate cap protects a whiteboard marker’s writing tip.',
    studentQuestion: 'If the cap is removed, how could the nib still be protected between uses?',
    studentPossibility: 'Guided by their innovation instructor through the Subtraction algorithm, students proposed a retractable tip that moves in for storage and out for writing.',
    image: '/images/exercises/marker-capless-concept.webp',
  },
  {
    name: 'Sound-focus classroom headphones',
    technique: 'Multiplication',
    copy: 'Duplicate an ear-cup control element and explore how the copies might serve different functions.',
    startingPoint: 'A classroom headphone has a control element in its ear cup.',
    studentQuestion: 'What possibilities emerge if that element is duplicated and each copy is given a different role?',
    studentPossibility: 'With their innovation instructor guiding Multiplication, students explore separate functions for focus/noise reduction and a quiet help signal.',
    image: '/images/exercises/sound-focus-headphones.webp',
  },
  {
    name: 'Quizfold notebook',
    technique: 'Multiplication',
    copy: 'Duplicate the writing surface as a fold-up question flap for a simple self-test.',
    startingPoint: 'A notebook provides a surface for writing.',
    studentQuestion: 'Could that writing surface be duplicated as a fold-up question flap?',
    studentPossibility: 'In this instructor-guided Multiplication exercise, students explore writing a prompt on the flap, covering an answer and self-testing.',
    image: '/images/exercises/quizfold-notebook.webp',
  },
  {
    name: 'Silent-blend cover',
    technique: 'Subtraction',
    copy: 'Subtract the separate blender lid and explore how its role could be integrated into the design.',
    startingPoint: 'A blender uses a separate conventional lid.',
    studentQuestion: 'If the separate lid is subtracted, how could its role be integrated into the blender?',
    studentPossibility: 'With their innovation instructor guiding Subtraction, students explore a hinged, integrated self-sealing cover in place of the separate lid.',
    image: '/images/exercises/silent-blend-cover.webp',
  },
];

const classroomSessions = [
  { poster: '/images/schools/classroom-photo-03.webp', video: '/media/outreach/outreach-session-01.mp4', title: 'A guided innovation workshop' },
  { poster: '/images/schools/classroom-photo-06.webp', video: '/media/outreach/outreach-session-02.mp4', title: 'A practical innovation session' },
];

const classroomPhotos = [
  { src: '/images/schools/timi-classroom-01.webp', alt: 'An instructor guiding students through a classroom exercise at Timi Comprehensive College', caption: 'A guided classroom exercise', school: 'timi', schoolLabel: 'Timi Comprehensive College' },
  { src: '/images/schools/timi-classroom-02.webp', alt: 'Students take part in a practical session at Timi Comprehensive College', caption: 'Students working through an idea', school: 'timi', schoolLabel: 'Timi Comprehensive College' },
  { src: '/images/schools/childs-will-classroom-01.webp', alt: 'An instructor explains a classroom concept at Child’s Will High School', caption: 'Exploring a concept together', school: 'childs-will', schoolLabel: 'Child’s Will High School' },
  { src: '/images/schools/childs-will-classroom-02.webp', alt: 'Students listen and write during a classroom session at Child’s Will High School', caption: 'Listening, thinking, recording', school: 'childs-will', schoolLabel: 'Child’s Will High School' },
  { src: '/images/schools/vic-mercy-classroom-01.webp', alt: 'Students learn with an instructor at Vic-Mercy College', caption: 'A classroom discussion', school: 'vic-mercy', schoolLabel: 'Vic-Mercy College' },
  { src: '/images/schools/vic-mercy-classroom-02.webp', alt: 'Students take part in a classroom learning session at Vic-Mercy College', caption: 'Learning in the classroom', school: 'vic-mercy', schoolLabel: 'Vic-Mercy College' },
  { src: '/images/schools/other-classroom-01.webp', alt: 'Students gather for a classroom learning session at Alison High School', caption: 'A classroom learning session', school: 'alison', schoolLabel: 'Alison High School' },
  { src: '/images/schools/other-classroom-02.webp', alt: 'A classroom board with notes from a learning session at Alison High School', caption: 'Notes from a learning session', school: 'alison', schoolLabel: 'Alison High School' },
];

const methodologyStages = [
  { label: 'Starting point', kicker: '01 · Start with what exists', title: 'Choose a familiar thing.', body: 'The exercise begins with an existing product or process students can examine. For the marker example, the starting item is an ordinary marker with a separate cover.', prompt: 'What are we starting with?', technique: 'The existing item' },
  { label: 'Explore structure', kicker: '02 · Notice parts and functions', title: 'Understand how it is arranged.', body: 'Students inspect the item’s components and consider what each one does. The marker cover protects the nib; naming that function makes the next question precise.', prompt: 'What are its parts—and what does each do?', technique: 'Structure · Function' },
  { label: 'Apply a technique', kicker: '03 · Use an innovation lens', title: 'Make a deliberate change.', body: 'With the innovation instructor guiding the process, students apply an innovation technique. In this case, they use Subtraction to remove the separate cover and examine what that changes.', prompt: 'What if this component were removed?', technique: 'Subtraction' },
  { label: 'Student thinking', kicker: '04 · Investigate what follows', title: 'Keep the question open.', body: 'Students generate and discuss ways the marker could still protect its nib without a separate cover. The instructor guides the algorithm; students do the exploring and develop the idea.', prompt: 'How might the nib be protected between uses?', technique: 'Student inquiry · instructor-guided' },
  { label: 'What it shows', kicker: '05 · Explain the possibility', title: 'Reimagine the function.', body: 'Students developed a retractable mechanism that moves the nib in for storage and out for writing—a proposed arrangement that retains the cover’s protective function. The exercise illustrates a way to rethink an existing thing; it does not claim a product was built or tested.', prompt: 'What possibility came from changing the structure?', technique: 'Subtraction → Replacement' },
];

const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
const render = routes[currentPath] || renderNotFound;
document.title = `${titles[currentPath] || 'Page not found'} | ${PROGRAMME}`;
document.querySelector('#main').innerHTML = `<div class="fade-in">${render()}</div>`;
setActiveNavigation(currentPath);
renderFooter();
setupNavigationMenu();
setupGallery();
setupMethodologyTabs();
setupImpactReveal();

function renderPortal() {
  return `
    <section class="home-hero" aria-labelledby="portal-title">
      <div class="home-hero-copy"><span class="eyebrow">Billypod Education Foundation</span><p class="hero-index">Education for possibility · 01 / 02</p><h1 id="portal-title">Beyond Learning.<br /><em>Towards Creating.</em></h1><p class="portal-lead">We help young people understand how the world works—and build the confidence to shape what comes next.</p><a class="button button-light" href="#our-work">Discover the work <span aria-hidden="true">↓</span></a><span class="home-hero-aside">Building Human<br />Flourishing Solutions</span></div>
      <figure class="home-hero-photo"><img src="/images/schools/timi-classroom-01.webp" alt="An instructor guiding students during a classroom innovation session at Timi Comprehensive College" width="2464" height="1856" fetchpriority="high" /><figcaption><span>Timi Comprehensive College</span><span>Guided student learning</span></figcaption></figure>
      <div class="hero-bottomline"><span>Curiosity is a starting point.</span><a href="/innovation">Explore Billypod Student Innovation <span aria-hidden="true">↗</span></a></div>
    </section>
    ${renderReachStats()}
    <section class="belief-section" id="our-work"><div class="wrap belief-layout"><div class="belief-label"><span class="eyebrow">What education can do</span><span class="belief-index">01 — A point of view</span></div><div><h2>Not only to understand the world.<br /><em>To take part in making it.</em></h2><p>Billypod Education Foundation works towards human flourishing through education that develops understanding, practical capability and the courage to create.</p></div></div></section>
    <section class="hhm-section"><div class="wrap hhm-layout"><div class="hhm-intro"><span class="eyebrow">A whole-person foundation</span><h2>Heart.<br />Hand.<br /><em>Mind.</em></h2><p>Flourishing asks for more than information. It calls for people who can care, think clearly and put understanding into action.</p></div><div class="hhm-list"><article><span>01</span><div><h3>Heart</h3><p>Care, character and responsibility towards other people.</p></div></article><article><span>02</span><div><h3>Mind</h3><p>Curiosity, sound reasoning and the habit of asking better questions.</p></div></article><article><span>03</span><div><h3>Hand</h3><p>Practical capability: turning what we understand into considered action.</p></div></article></div></div></section>
    <section class="pathways-section" id="pathways"><div class="wrap"><div class="section-heading-wide"><span class="eyebrow">Two educational pathways</span><h2>Different ways of learning.<br /><em>One human purpose.</em></h2></div><div class="pathway-editorial-list"><article class="pathway-editorial pathway-innovation"><span class="pathway-number">01</span><div><span class="pathway-label">Billypod Student Innovation</span><h3>Investigate what exists.<br /><em>Discover what else is possible.</em></h3><p>Students explore the structure of familiar things and use systematic innovation techniques to develop possibilities.</p><a class="text-link" href="/innovation">Explore Student Innovation <span aria-hidden="true">↗</span></a></div><span class="pathway-symbol" aria-hidden="true">SIT</span></article><article class="pathway-editorial pathway-technology"><span class="pathway-number">02</span><div><span class="pathway-label">Technology Education</span><h3>Understand the tools.<br /><em>Make with intention.</em></h3><p>A complementary learning pathway in Billypod’s work towards Building Human Flourishing Solutions.</p><a class="text-link" href="/technology-education">Explore Technology Education <span aria-hidden="true">↗</span></a></div><span class="pathway-symbol" aria-hidden="true">TE</span></article></div></div></section>
    <section class="home-method-section"><div class="wrap"><div class="home-method-heading"><span class="eyebrow">A way of seeing differently</span><span class="belief-index">02 — From question to possibility</span></div><h2>Innovation is not a lucky guess.<br /><em>It is a practice.</em></h2>${methodologyDemo('home-method-demo')}<a class="text-link" href="/innovation/approach">Explore the full approach <span aria-hidden="true">↗</span></a></div></section>
    <section class="home-evidence-section"><div class="wrap evidence-layout"><div class="evidence-copy"><span class="eyebrow">Real learning, in real classrooms</span><h2>Ideas take shape<br /><em>in company.</em></h2><p>See students and instructors working through practical sessions across Billypod outreach. Photographs and video document learning as it happened.</p><a class="text-link" href="/innovation/classroom-experience">Enter the classroom <span aria-hidden="true">↗</span></a></div><figure class="evidence-photo"><img src="/images/schools/childs-will-classroom-02.webp" alt="Students following a classroom explanation at Child’s Will High School" loading="eager" /><figcaption><span>Child’s Will High School</span><span>Classroom documentation</span></figcaption></figure></div></section>
    <section class="home-partner-band"><div class="wrap"><span class="eyebrow">Education is work we do together</span><h2>Make room for<br /><em>what’s possible.</em></h2><a class="button button-light" href="/innovation/get-involved">Partner with Billypod <span aria-hidden="true">↗</span></a></div></section>
  `;
}

function renderInnovation() {
  return `
    <section class="innovation-hero innovation-hero-editorial"><div class="wrap"><div class="innovation-hero-top"><span class="eyebrow">Billypod Student Innovation</span><span class="belief-index">A practice of looking again · 01</span></div><div class="innovation-hero-grid"><div class="innovation-copy"><h1>Start with<br />what <em>exists.</em></h1><p class="lead">Then ask what else it could do. Students investigate familiar structures and develop new possibilities with their innovation instructor’s guidance.</p><a class="button" href="/innovation/approach">Explore the method <span aria-hidden="true">↗</span></a></div><figure class="innovation-photo"><img src="/images/schools/timi-classroom-02.webp" alt="Students explore an idea with their instructor at Timi Comprehensive College" width="2464" height="1856" fetchpriority="high" /><figcaption><span>Timi Comprehensive College</span><span>Students investigate, instructor guides</span></figcaption></figure></div><div class="innovation-hero-footer"><span>01 — Observe</span><span>02 — Apply a technique</span><span>03 — Develop a possibility</span></div></div></section>
    <section class="practice-band"><div class="wrap practice-inner"><span class="practice-sticker">50 / 50</span><div><span class="eyebrow">The learning structure</span><h2>Half theory.<br /><em>Half practical.</em></h2></div><p>Innovation principles and techniques become more meaningful when students work through guided exercises. Students do the investigating; the instructor guides their use of the method.</p></div></section>
    <section class="innovation-approach-preview"><div class="wrap approach-preview-grid"><div><span class="eyebrow">A practical way to think</span><h2>Not “think outside the box.”<br /><em>Look inside the thing.</em></h2><p>Students learn to examine structure: what a product is made of, what its parts do, and what might change when those parts are reimagined.</p><a class="text-link" href="/innovation/approach">Walk through the approach <span aria-hidden="true">↗</span></a></div>${methodologyDemo('innovation-method-demo')}</div></section>
    <section class="section exercises-section"><div class="wrap"><div class="section-head"><div><span class="eyebrow">Guided student exercises</span><h2>One change.<br /><em>A new possibility.</em></h2></div><p>Four examples show how students apply Subtraction or Multiplication to something familiar. Each story explains the question and the student thinking.</p></div>${exampleCards()}<p class="exercise-more-link"><a class="text-link" href="/innovation/showcase">Read each exercise in detail <span aria-hidden="true">→</span></a></p></div></section>
    <section class="innovation-fieldnote"><div class="wrap fieldnote-layout"><figure><img src="/images/schools/vic-mercy-classroom-01.webp" alt="An instructor leading a classroom learning session at Vic-Mercy College" loading="eager" /><figcaption><span>Vic-Mercy College</span><span>Learning in practice</span></figcaption></figure><div><span class="eyebrow">The people make the work</span><h2>Questions grow<br />in <em>conversation.</em></h2><p>Innovation is learned together. Students contribute observations and possibilities; the instructor frames the exercise and guides the process.</p><a class="text-link" href="/innovation/classroom-experience">See classroom sessions <span aria-hidden="true">↗</span></a></div></div></section>
    <section class="section-tight"><div class="wrap invitation-strip"><span class="invitation-star" aria-hidden="true">+ </span><p>Bring structured innovation learning to your school.</p><a class="button" href="/innovation/get-involved">Partner or sponsor ↗</a></div></section>
  `;
}

function renderTechnology() {
  return `
    <section class="technology-hero"><div class="wrap technology-card">
      <span class="eyebrow">Billypod Education Foundation · Pathway 02</span>
      <span class="technology-symbol" aria-hidden="true">✳</span>
      <h1>Technology<br /><em>Education</em></h1>
      <p class="lead">Technology Education is one of the two learning pathways through which Billypod works towards Building Human Flourishing Solutions.</p>
      <p>Explore this pathway alongside Billypod Student Innovation.</p>
      <a class="button" href="/">Back to both pathways <span aria-hidden="true">↗</span></a>
    </div></section>
  `;
}

function renderApproach() {
  return `
    <section class="page-hero approach-hero"><div class="wrap"><div class="innovation-hero-top"><span class="eyebrow">Billypod Student Innovation · The method</span><span class="belief-index">Theory meets practice</span></div><h1>Innovation begins<br /><em>with what exists.</em></h1><p class="lead">A deliberate way to investigate familiar things. The instructor guides the method; students do the questioning, exploring and idea development.</p></div></section>
    <section class="approach-demo-section"><div class="wrap"><div class="approach-demo-heading"><span class="eyebrow">Move through the method</span><h2>Five stages.<br /><em>One curious mind.</em></h2></div>${methodologyDemo('full-method-demo')}<p class="approach-disclaimer">This explainer follows the five-part progression from starting point to what the exercise demonstrates. The instructor guides the algorithm; students do the investigating and develop the idea.</p></div></section>
    <section class="approach-example-band"><div class="wrap approach-example-layout"><figure><img src="/images/exercises/marker-capless-concept.webp" alt="Illustration of the capless marker idea with a retractable nib" loading="eager" /><figcaption>Concept illustration · not a tested product</figcaption></figure><div><span class="eyebrow">A student exercise · Subtraction → Replacement</span><h2>Remove the cap.<br /><em>Keep its purpose.</em></h2><p>The starting item is a marker with a separate cover that protects its nib. Guided through the Subtraction algorithm by the innovation instructor, students developed the idea of a retractable tip: in for storage, out for writing.</p><p>The protection function is retained through a different arrangement. The illustration communicates the proposal; it does not establish that a physical marker has been made or tested.</p><a class="text-link" href="/innovation/showcase">Explore all four exercises <span aria-hidden="true">↗</span></a></div></div></section>
  `;
}

function methodologyDemo(id) {
  return `
    <div class="method-demo" id="${id}">
      <div class="method-tabs" role="tablist" aria-label="Innovation methodology stages">
        ${methodologyStages.map((stage, index) => `<button class="method-tab" id="${id}-tab-${index + 1}" type="button" role="tab" aria-selected="${index === 0}" aria-controls="${id}-panel-${index + 1}" tabindex="${index === 0 ? 0 : -1}" data-method-index="${index}"><span>0${index + 1}</span>${stage.label}</button>`).join('')}
      </div>
      <div class="method-panels">
        ${methodologyStages.map((stage, index) => `<section class="method-panel" id="${id}-panel-${index + 1}" role="tabpanel" aria-labelledby="${id}-tab-${index + 1}" ${index === 0 ? '' : 'hidden'}><span class="method-panel-kicker">${stage.kicker}</span><h3>${stage.title}</h3><p>${stage.body}</p><div class="method-prompt"><span>Ask</span><strong>${stage.prompt}</strong></div><span class="method-technique">${stage.technique}</span></section>`).join('')}
      </div>
      <div class="method-progress" aria-hidden="true"><span></span></div>
    </div>
  `;
}

function renderShowcase() {
  return `
    <section class="page-hero exercise-page-hero"><div class="wrap"><span class="eyebrow">Student innovation exercises</span><h1>Students do the exploring.<br />Their instructor guides the method.</h1><p class="lead">Each exercise starts with something familiar. Students examine how it is structured and use Subtraction or Multiplication with guidance from their innovation instructor to develop a new possibility.</p></div></section>
    <section class="exercise-method-section"><div class="wrap"><div class="exercise-method-intro"><div><span class="eyebrow">How a guided exercise works</span><h2>Students investigate.<br />The instructor guides.</h2></div><p>The innovation instructor introduces the technique and guides the questions. Students do the investigating and generate the ideas. The illustrations below help explain each possibility; they are not evidence of built or tested products.</p></div><ol class="exercise-method-steps"><li class="exercise-method-step"><span>01</span><strong>Start with what exists</strong><p>Look closely at a familiar item and the parts or functions it already has.</p></li><li class="exercise-method-step"><span>02</span><strong>Apply a technique</strong><p>Use Subtraction or Multiplication with the innovation instructor’s guidance.</p></li><li class="exercise-method-step"><span>03</span><strong>Develop a possibility</strong><p>Students express a new configuration and explain how it could work.</p></li></ol></div></section>
    <section class="exercise-stories-section"><div class="wrap"><div class="section-head"><div><span class="eyebrow">Four guided student exercises</span><h2>From an existing item to an idea.</h2></div><p>Each illustration is a concept image—not a photograph of a finished product.</p></div>${exerciseStories()}</div></section>
    <section class="section-tight"><div class="wrap invitation-strip"><span class="invitation-star" aria-hidden="true">✳</span><p>Innovation begins by asking what else an existing thing could do.</p><a class="button" href="/innovation/approach">Explore our approach ↗</a></div></section>
  `;
}

function exerciseStories() {
  return `
    <div class="exercise-story-list">
      ${examples.map((example, index) => `
        <article class="exercise-story exercise-story-${index + 1}">
          <figure class="exercise-story-figure">
            <img src="${example.image}" alt="Illustration of the ${example.name} concept" loading="eager">
            <figcaption>Illustrative concept—not evidence of a built or tested product.</figcaption>
          </figure>
          <div class="exercise-story-copy">
            <div class="exercise-story-meta"><span class="exercise-story-number">0${index + 1}</span><span>Student exercise · guided by the innovation instructor</span></div>
            <span class="technique-tag">${example.technique}</span>
            <h2>${example.name}</h2>
            <dl class="exercise-story-details">
              <div><dt>Starting point</dt><dd>${example.startingPoint}</dd></div>
              <div><dt>Question for students</dt><dd>${example.studentQuestion}</dd></div>
              <div><dt>Possibility students explore</dt><dd>${example.studentPossibility}</dd></div>
            </dl>
          </div>
        </article>
      `).join('')}
    </div>
  `;
}

function exampleCards() {
  return `
    <div class="exercise-grid">
      ${examples.map((example, index) => `
        <article class="exercise-card exercise-card-${index + 1}">
          <div class="exercise-image-wrap"><img class="concept-image" src="${example.image}" alt="Illustration of the ${example.name} concept" loading="eager"><span class="exercise-index">0${index + 1}</span></div>
          <div class="exercise-copy"><span class="exercise-guided-label">Student exercise · instructor-guided</span><span class="technique-tag">${example.technique}</span><h3>${example.name}</h3><p>${example.copy}</p></div>
        </article>
      `).join('')}
    </div>
  `;
}

function renderReachStats() {
  return `
    <section class="reach-section" aria-label="Billypod Student Innovation reach">
      <div class="wrap reach-strip">
        <div class="reach-heading"><span class="eyebrow">Billypod Student Innovation</span><h2>Reach that matters.</h2></div>
        <div class="reach-stat"><strong>120</strong><span>Students reached</span></div>
        <div class="reach-stat"><strong>4</strong><span>Schools reached</span></div>
        <div class="reach-stat"><strong>1</strong><span>Local government area · Surulere, Lagos, Nigeria</span></div>
      </div>
    </section>
  `;
}

function classroomVideoCards() {
  return `
    <div class="school-media-grid">
      ${classroomSessions.map((session, index) => `
        <article class="school-media-card school-media-card-${index + 1}">
          <div class="classroom-media-heading"><span class="eyebrow">Outreach video 0${index + 1}</span><span class="school-dot" aria-hidden="true">▶</span></div>
          <video controls preload="none" playsinline poster="${session.poster}" aria-label="${session.title}">
            <source src="${session.video}" type="video/mp4">
            Video playback is not supported by this browser.
          </video>
          <p>${session.title}</p>
        </article>
      `).join('')}
    </div>
  `;
}

function classroomPhotoGallery() {
  return `
    <div class="gallery-filters" role="group" aria-label="Filter classroom photographs">
      <button type="button" data-gallery-filter="all" aria-pressed="true">All photographs</button>
      <button type="button" data-gallery-filter="timi" aria-pressed="false">Timi Comprehensive College</button>
      <button type="button" data-gallery-filter="childs-will" aria-pressed="false">Child’s Will High School</button>
      <button type="button" data-gallery-filter="vic-mercy" aria-pressed="false">Vic-Mercy College</button>
      <button type="button" data-gallery-filter="alison" aria-pressed="false">Alison High School</button>
    </div>
    <div class="classroom-gallery">
      ${classroomPhotos.map((photo, index) => `
        <button class="gallery-photo" type="button" data-gallery-index="${index}" data-gallery-school="${photo.school}" aria-label="Enlarge image: ${photo.caption} · ${photo.schoolLabel}">
          <img src="${photo.src}" alt="${photo.alt}" loading="eager">
          <span class="gallery-photo-caption"><strong>${photo.caption}</strong><small>${photo.schoolLabel}</small></span>
        </button>
      `).join('')}
    </div>
    <dialog class="gallery-dialog" aria-label="Enlarged classroom photograph">
      <form method="dialog"><button class="gallery-close" aria-label="Close enlarged image">×</button></form>
      <button class="gallery-previous" type="button" aria-label="Previous photograph">←</button><img class="gallery-dialog-image" alt=""><button class="gallery-next" type="button" aria-label="Next photograph">→</button>
      <p class="gallery-dialog-caption"></p>
    </dialog>
  `;
}

function renderClassroomExperience() {
  return `
    <section class="page-hero classroom-hero"><div class="wrap"><span class="eyebrow">Billypod Student Innovation · In the classroom</span><h1>Learning is<br /><em>something we do.</em></h1><p class="lead">Authentic photographs and short outreach recordings show students and instructors at work during practical innovation sessions.</p></div></section>
    <section class="classroom-video-section"><div class="wrap"><div class="section-head"><div><span class="eyebrow">Watch</span><h2>Workshops in action.</h2></div><p>Short outreach recordings from practical innovation sessions.</p></div>${classroomVideoCards()}</div></section>
    <section class="classroom-gallery-section"><div class="wrap"><div class="section-head"><div><span class="eyebrow">Explore the photographs</span><h2>Different rooms.<br /><em>Shared curiosity.</em></h2></div><p>Filter the authentic classroom images, then select any photograph for a closer view. Folder names are not used as school names unless confirmed.</p></div>${classroomPhotoGallery()}</div></section>
  `;
}

function renderResources() {
  return `<section class="page-hero"><div class="wrap"><span class="eyebrow">Innovation</span><h1>Learning resources</h1><p class="lead">Ideas to help learners look again at familiar products and explore how they might work differently.</p><a class="text-link" href="/innovation/showcase">View the exercises <span aria-hidden="true">→</span></a></div></section>`;
}

function renderImpact() {
  return `<section class="page-hero impact-hero"><div class="wrap"><span class="eyebrow">Programme reach</span><h1>Building solutions,<br />reaching learners.</h1><p class="lead">A picture of Billypod Student Innovation’s reach and learning structure.</p></div></section>${renderReachStats()}<section class="section"><div class="wrap reach-context"><span class="eyebrow">How learning is structured</span><h2>Half theory.<br /><em>Half practical.</em></h2><p>The programme combines learning innovation principles with guided practical exercises. Reach figures describe students and schools reached, not completed projects or measured outcomes.</p></div></section>`;
}

function renderSchools() {
  const profiles = [
    { key: 'timi', name: 'Timi Comprehensive College', image: '/images/schools/timi-classroom-02.webp', alt: 'An innovation instructor and students in a classroom at Timi Comprehensive College', caption: 'A guided classroom exercise', note: 'A classroom story from the photo folder confirmed by the user.' },
    { key: 'childs-will', name: 'Child’s Will High School', image: '/images/schools/childs-will-classroom-01.webp', alt: 'An instructor presenting to students at Child’s Will High School', caption: 'Exploring a concept', note: 'Classroom photographs and an outreach-session video are available.' },
    { key: 'vic-mercy', name: 'Vic-Mercy College', image: '/images/schools/vic-mercy-classroom-01.webp', alt: 'An instructor and students during a lesson at Vic-Mercy College', caption: 'Learning through discussion', note: 'Classroom photographs and an outreach-session video are available.' },
    { key: 'alison', name: 'Alison High School', image: '/images/schools/other-classroom-01.webp', alt: 'Students gather for a classroom learning session at Alison High School', caption: 'A classroom learning session', note: 'The school identity is confirmed by the user; classroom photographs are available.' },
  ];
  return `
    <section class="page-hero schools-hero"><div class="wrap"><div class="innovation-hero-top"><span class="eyebrow">Billypod Student Innovation · School communities</span><span class="belief-index">Human evidence</span></div><h1>Learning is local.<br /><em>Possibility travels.</em></h1><p class="lead">A look at the school communities where students have explored structured innovation through guided classroom work.</p></div></section>
    ${renderReachStats()}
    <section class="schools-directory-section"><div class="wrap"><div class="section-head"><div><span class="eyebrow">Photo stories from identified schools</span><h2>Real people.<br /><em>Real learning spaces.</em></h2></div><p>The confirmed reach is four schools. The four confirmed school communities are represented by classroom photo stories.</p></div><div class="school-profile-list">${profiles.map((school, index) => `<article class="school-profile"><span class="school-profile-index">0${index + 1}</span><figure><img src="${school.image}" alt="${school.alt}" loading="eager"><figcaption>${school.caption}</figcaption></figure><div class="school-profile-copy"><span class="eyebrow">Classroom photo story</span><h3>${school.name}</h3><p>${school.note}</p><a class="text-link" href="/innovation/classroom-experience?school=${school.key}">See classroom photographs <span aria-hidden="true">↗</span></a></div></article>`).join('')}</div><div class="school-directory-note"><strong>Surulere, Lagos, Nigeria.</strong><span>Billypod Student Innovation has reached students in four schools across one local government area.</span></div><a class="text-link" href="/innovation/classroom-experience">Explore all classroom images and videos <span aria-hidden="true">↗</span></a></div></section>
  `;
}

function renderGetInvolved() {
  return `
    <section class="partnership-hero"><div class="wrap partnership-hero-inner"><span class="eyebrow">Let’s build something meaningful</span><h1>Partner with<br /><span>possibility.</span></h1><p class="lead">Interested in supporting Billypod’s work in Innovation and Technology Education? Tell us a little about your school, organisation or sponsorship interest.</p><a class="button" href="#partnership-form">Go to the form <span aria-hidden="true">↓</span></a><span class="partnership-doodle" aria-hidden="true">✳</span></div></section>
    <section class="form-section" id="partnership-form"><div class="wrap form-layout">
      <aside class="form-intro"><span class="eyebrow">Partnership &amp; sponsorship</span><h2>Let’s start a conversation.</h2><p>Share your details using the form. We’ll learn about your interest in partnering with or sponsoring Billypod’s education work.</p><a class="form-fallback" href="${PARTNERSHIP_FORM_LINK}" target="_blank" rel="noopener noreferrer">Open the form in Google Forms <span aria-hidden="true">↗</span></a><p class="form-help">If the embedded form does not appear or asks you to sign in, use the link above.</p></aside>
      <div class="form-frame-wrap"><iframe class="partnership-form" src="${PARTNERSHIP_FORM}" title="Billypod partnership and sponsorship form" loading="eager" referrerpolicy="strict-origin-when-cross-origin" width="640" height="1300" frameborder="0" marginheight="0" marginwidth="0">Loading the partnership form…</iframe></div>
    </div></section>
  `;
}

function renderNotFound() {
  return `<section class="page-hero"><div class="wrap"><h1>Page not found</h1><a class="text-link" href="/">Return home <span aria-hidden="true">→</span></a></div></section>`;
}

function setActiveNavigation(path) {
  document.querySelectorAll('[data-route]').forEach((link) => {
    if (link.dataset.route === path) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function setupNavigationMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('is-open', open);
  });
  nav.addEventListener('click', (event) => {
    if (!event.target.closest('a')) return;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  });
}

function setupGallery() {
  const dialog = document.querySelector('.gallery-dialog');
  if (!dialog) return;
  const image = dialog.querySelector('.gallery-dialog-image');
  const caption = dialog.querySelector('.gallery-dialog-caption');
  const tiles = [...document.querySelectorAll('[data-gallery-index]')];
  const filterButtons = [...document.querySelectorAll('[data-gallery-filter]')];
  const previous = dialog.querySelector('.gallery-previous');
  const next = dialog.querySelector('.gallery-next');
  let visibleIndices = tiles.map((button) => Number(button.dataset.galleryIndex));
  let activeIndex = 0;
  const showPhoto = (index) => {
    activeIndex = (index + visibleIndices.length) % visibleIndices.length;
    const photo = classroomPhotos[visibleIndices[activeIndex]];
    if (!photo) return;
    image.src = photo.src;
    image.alt = photo.alt;
    caption.textContent = `${photo.caption} · ${photo.schoolLabel}`;
    previous.hidden = visibleIndices.length < 2;
    next.hidden = visibleIndices.length < 2;
  };
  const applyFilter = (filter) => {
    visibleIndices = [];
    tiles.forEach((button) => {
      const match = filter === 'all' || button.dataset.gallerySchool === filter;
      button.hidden = !match;
      if (match) visibleIndices.push(Number(button.dataset.galleryIndex));
    });
    filterButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.galleryFilter === filter)));
  };
  filterButtons.forEach((button) => button.addEventListener('click', () => applyFilter(button.dataset.galleryFilter)));
  const requestedSchool = new URLSearchParams(window.location.search).get('school');
  if (requestedSchool && filterButtons.some((button) => button.dataset.galleryFilter === requestedSchool)) applyFilter(requestedSchool);
  tiles.forEach((button) => {
    button.addEventListener('click', () => {
      const index = visibleIndices.indexOf(Number(button.dataset.galleryIndex));
      showPhoto(index < 0 ? 0 : index);
      dialog.showModal();
    });
  });
  previous.addEventListener('click', () => showPhoto(activeIndex - 1));
  next.addEventListener('click', () => showPhoto(activeIndex + 1));
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); showPhoto(activeIndex - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); showPhoto(activeIndex + 1); }
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

function setupMethodologyTabs() {
  document.querySelectorAll('.method-demo').forEach((demo) => {
    const tabs = [...demo.querySelectorAll('[role="tab"]')];
    const panels = [...demo.querySelectorAll('[role="tabpanel"]')];
    const progress = demo.querySelector('.method-progress span');
    const activate = (index, focus = false) => {
      tabs.forEach((tab, i) => {
        const selected = i === index;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        panels[i].hidden = !selected;
      });
      if (progress) progress.style.transform = `scaleX(${(index + 1) / tabs.length})`;
      if (focus) tabs[index].focus();
    };
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(index));
      tab.addEventListener('keydown', (event) => {
        let next = index;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + tabs.length - 1) % tabs.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = tabs.length - 1;
        if (next !== index) { event.preventDefault(); activate(next, true); }
      });
    });
    activate(Math.max(0, tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true')));
  });
}

function setupImpactReveal() {
  const stats = document.querySelectorAll('.reach-stat');
  if (!stats.length) return;
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stats.forEach((stat) => stat.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    observer.unobserve(entry.target);
  }), { threshold: .25 });
  stats.forEach((stat, index) => {
    stat.style.setProperty('--stat-delay', `${index * 110}ms`);
    observer.observe(stat);
  });
}

function renderFooter() {
  document.querySelector('#footer').innerHTML = `
    <div class="wrap footer-refresh">
      <div class="footer-promise"><span class="footer-emblem" aria-hidden="true">✳</span><div><span class="footer-brand-name">Billypod Student Innovation</span><p>${PURPOSE}</p></div></div>
      <nav class="footer-links" aria-label="Programme links">
        <a href="/">Home</a><a href="/innovation">Innovation</a><a href="/technology-education">Technology Education</a><a href="/innovation/approach">Our Approach</a><a href="/innovation/showcase">Four Exercises</a><a href="/innovation/impact">Reach</a><a href="/innovation/schools">Schools</a><a href="/innovation/classroom-experience">Classroom Experience</a><a href="/innovation/get-involved">Partner or Sponsor</a>
      </nav>
      <div class="footer-end"><span>Learning that leads to possibility.</span><a href="https://www.instagram.com/billypodeducationfoundation/" target="_blank" rel="noopener noreferrer">Billypod Education Foundation ↗</a></div>
    </div>
  `;
}
