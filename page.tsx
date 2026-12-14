import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Workflow, PanelsTopLeft,
  ShoppingBag, Mail, Video, PenTool, Check, Linkedin, Instagram, Facebook, Image as ImageIcon
} from "lucide-react";
import Image from "next/image";

const projects = [
  {
    number: "01",
    name: "Sonhar Sport",
    type: "Sports organisation · WordPress + Elementor",
    description: "A website for a sports organisation, structured to communicate its mission and make key information easier for visitors to find.",
    url: "https://sonharsports.org",
    tag: "WordPress",
    image: "https://static.wixstatic.com/media/a530ff_ec23c54de4624617a38adac5662f6eb6~mv2.png/v1/fill/w_386%2Ch_265%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/ChatGPT%20Image%20Jul%2025%2C%202026%2C%2005_03_10%20PM.png",
    tone: "blue"
  },
  {
    number: "02",
    name: "Jenelle Tremblett",
    type: "Real estate · Squarespace",
    description: "A real estate website experience designed to present the agent's services and make the brand easier to explore.",
    url: "https://www.jenelletremblett.com",
    tag: "Squarespace",
    image: "https://static.wixstatic.com/media/a530ff_9983f9edbe814aea98d99d6419a50287~mv2.png/v1/fill/w_386%2Ch_265%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/ChatGPT%20Image%20Jul%2029%2C%202026%2C%2011_42_46%20PM.png",
    tone: "violet"
  },
  {
    number: "03",
    name: "Lauren Brooke",
    type: "Beauty e-commerce · Shopify",
    description: "A Shopify storefront created to showcase beauty products and support a clear, convenient shopping journey.",
    url: "https://www.laurenbrookecosmetiques.com",
    tag: "Shopify",
    image: "https://static.wixstatic.com/media/a530ff_f0ed2cfe2fa34a0da9f3455262be5f7d~mv2.png/v1/fill/w_386%2Ch_265%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/ChatGPT%20Image%20Jul%2029%2C%202026%2C%2003_23_29%20AM.png",
    tone: "pink"
  },
  {
    number: "04",
    name: "Sir4ourth",
    type: "Event management · WordPress + Elementor",
    description: "An event-focused website built to introduce the organisation and help visitors discover its offering.",
    url: "https://sir4ourth.com",
    tag: "WordPress",
    image: "https://static.wixstatic.com/media/a530ff_93919e6479b04241854717db5aa88a01~mv2.png/v1/fill/w_386%2Ch_265%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/Event%20Management%20Website.png",
    tone: "orange"
  }
];

const automationProjects = [
  { title: "AI Automated LinkedIn Generator", image: "https://static.wixstatic.com/media/a530ff_6ab40c7f0f35476cbd85efa9dd0e81ab~mv2.jpg/v1/fill/w_237%2Ch_117%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/a530ff_6ab40c7f0f35476cbd85efa9dd0e81ab~mv2.jpg" },
  { title: "Facebook Ads to DripJobs CRM", image: "https://static.wixstatic.com/media/a530ff_99e8e2391dec45dea2a80095b83e581d~mv2.jpg/v1/fill/w_237%2Ch_129%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/a530ff_99e8e2391dec45dea2a80095b83e581d~mv2.jpg" },
  { title: "Lead Scraping Automation", image: "https://static.wixstatic.com/media/a530ff_fee56be1d32d4de0a9be7d0f81097a6c~mv2.jpg/v1/fill/w_237%2Ch_103%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/a530ff_fee56be1d32d4de0a9be7d0f81097a6c~mv2.jpg" },
  { title: "Real Estate Automated Workflow", image: "https://static.wixstatic.com/media/a530ff_78db19536dde4781a021ed8f70e8ada2~mv2.jpg/v1/fill/w_239%2Ch_205%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/a530ff_78db19536dde4781a021ed8f70e8ada2~mv2.jpg" },
  { title: "Zapier Lead Generation Automation", image: "https://static.wixstatic.com/media/a530ff_6ce8315bf19e4383b5a35f1adac3f639~mv2.png/v1/fill/w_237%2Ch_102%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/a530ff_6ce8315bf19e4383b5a35f1adac3f639~mv2.png" },
  { title: "TikTok Automation & Trend Replicator", image: "https://static.wixstatic.com/media/a530ff_a81d203d9a934323bf8abbd173275390~mv2.jpg/v1/fill/w_237%2Ch_93%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/a530ff_a81d203d9a934323bf8abbd173275390~mv2.jpg" },
  { title: "Keyword Cluster Automated Workflow", image: "https://static.wixstatic.com/media/a530ff_fd98fb0e9b00472ab8abd41a8253a27a~mv2.jpg/v1/fill/w_237%2Ch_133%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/a530ff_fd98fb0e9b00472ab8abd41a8253a27a~mv2.jpg" }
];

const ecommerceSamples = [
  { title: "Digital planner", image: "https://static.wixstatic.com/media/a530ff_4ced0d51f94d41e9a43404e2645ba5ff~mv2.jpg/v1/fill/w_250%2Ch_250%2Cal_c%2Cq_90%2Cenc_auto/a530ff_4ced0d51f94d41e9a43404e2645ba5ff~mv2.jpg" },
  { title: "Planner design", image: "https://static.wixstatic.com/media/a530ff_41b6207056b84ddbbda432141ae5c984~mv2.jpg/v1/fill/w_250%2Ch_250%2Cal_c%2Cq_90%2Cenc_auto/a530ff_41b6207056b84ddbbda432141ae5c984~mv2.jpg" },
  { title: "Print-on-demand apparel", image: "https://static.wixstatic.com/media/a530ff_7cda60f6eb9e498fbc81f4fb5ce45542~mv2.jpg/v1/fill/w_250%2Ch_179%2Cal_c%2Cq_90%2Cenc_auto/a530ff_7cda60f6eb9e498fbc81f4fb5ce45542~mv2.jpg" }
];

const graphicSamples = [
  { title: "Website and graphic design", image: "https://static.wixstatic.com/media/a530ff_534ca748e4224e14a394ceb231edf168~mv2.png/v1/fill/w_250%2Ch_486%2Cal_c%2Cq_95%2Cenc_auto/a530ff_534ca748e4224e14a394ceb231edf168~mv2.png" },
  { title: "Brand and marketing design", image: "https://static.wixstatic.com/media/a530ff_bad9b65389074aa39be501a47cce4989~mv2.png/v1/fill/w_250%2Ch_200%2Cal_c%2Cq_95%2Cenc_auto/a530ff_bad9b65389074aa39be501a47cce4989~mv2.png" },
  { title: "Website case study", image: "https://static.wixstatic.com/media/a530ff_3c5571acef3e44edae9008ffac8a33a2~mv2.png/v1/fill/w_250%2Ch_722%2Cal_c%2Cq_95%2Cenc_auto/a530ff_3c5571acef3e44edae9008ffac8a33a2~mv2.png" }
];

const creativeWork = [
  "Digital planner designs",
  "Print-on-demand and apparel designs",
  "Logo and brand identity",
  "Marketing flyers and promotional graphics",
  "Social media graphics",
  "Custom visual design"
];

const services = [
  {
    icon: PanelsTopLeft,
    no: "01",
    title: "Websites & digital experiences",
    text: "Strategic, responsive websites that make your value clear, build trust and guide visitors towards the next step.",
    items: ["WordPress & Elementor", "Webflow, Wix & Squarespace", "Website redesigns"]
  },
  {
    icon: Workflow,
    no: "02",
    title: "Funnels & conversion journeys",
    text: "Purpose-built landing pages and funnels that turn interest into enquiries, applications, bookings and sales.",
    items: ["Landing pages", "Lead capture systems", "Sales and application funnels"]
  },
  {
    icon: ShoppingBag,
    no: "03",
    title: "E-commerce & online stores",
    text: "Store experiences that help customers understand your products, shop confidently and complete purchases.",
    items: ["Shopify & WooCommerce", "Etsy shop optimisation", "Product and store setup"]
  },
  {
    icon: Workflow,
    no: "04",
    title: "AI automation & CRM systems",
    text: "Connected workflows that reduce repetitive admin, keep leads moving and give you more room to focus on delivery.",
    items: ["n8n, Make & Zapier", "CRM and lead workflows", "AI-powered processes"]
  },
  {
    icon: Mail,
    no: "05",
    title: "Email marketing & outreach",
    text: "Practical email systems for nurturing prospects, following up consistently and supporting customer relationships.",
    items: ["Klaviyo, Mailchimp & Brevo", "Lead generation workflows", "Instantly & Smartlead"]
  },
  {
    icon: Video,
    no: "06",
    title: "AI video & creative content",
    text: "Professional visual content that helps brands explain ideas, present offers and show up consistently online.",
    items: ["AI video production", "Explainer and promotional videos", "Visual content design"]
  }
];

const process = [
  ["01", "Understand the business", "We start with your audience, offer, bottlenecks and the outcome the project needs to support."],
  ["02", "Map the experience", "I shape the structure, user journey and technical approach before moving into production."],
  ["03", "Build and connect", "The design, development and relevant tools come together into one coherent experience."],
  ["04", "Launch and improve", "We test the details, launch confidently and identify opportunities to improve over time."]
];

export default function Home() {
  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#top" aria-label="Martins home"><span className="brand-mark">M.</span><span>OPARA C. MARTINS</span></a>
        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#work">Portfolio</a>
          <a href="#about">About</a>
          <a href="#process">Process</a>
        </div>
        <a className="nav-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={15}/></a>
        <a className="mobile-cta" href="#contact" aria-label="Contact"><ArrowUpRight size={20}/></a>
      </nav>

      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> INDEPENDENT DIGITAL PARTNER <span className="eyebrow-line"/></div>
          <h1>Make your digital presence work <em>as hard as you do.</em></h1>
          <p className="hero-sub">I help coaches and course creators turn scattered digital touchpoints into clear, connected experiences that attract the right people, build trust and move them to action.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#contact">Start a project <ArrowUpRight size={17}/></a>
            <a className="text-link" href="#work">Explore selected work <ArrowDownRight size={16}/></a>
          </div>
          <div className="hero-proof">
            <div className="proof-avatars"><span>W</span><span>F</span><span>A</span></div>
            <p><strong>Strategy meets execution.</strong><br/>Design, technology and systems in one place.</p>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract digital system illustration">
          <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
          <div className="art-glow"/>
          <div className="art-card card-main">
            <div className="card-top"><span className="tiny-label">DIGITAL EXPERIENCE</span><span className="live-pill">● LIVE</span></div>
            <div className="art-headline">A better journey.<br/><span>Stronger momentum.</span></div>
            <div className="art-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/></div>
            <div className="art-card-foot"><span>STRATEGY</span><span>DESIGN</span><span>SYSTEMS</span></div>
          </div>
          <div className="float-chip chip-one"><span className="chip-icon"><PanelsTopLeft size={16}/></span><span><b>Web experiences</b><small>Built around your goals</small></span></div>
          <div className="float-chip chip-two"><span className="chip-icon chip-purple"><Workflow size={16}/></span><span><b>Connected systems</b><small>Less manual busywork</small></span></div>
          <div className="art-index">01 / 04 <span>— DIGITAL THAT WORKS</span></div>
        </div>
        <div className="hero-bottom"><span>BASED IN NIGERIA · WORKING WORLDWIDE</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="intro-band">
        <div className="wrap intro-inner">
          <p className="section-kicker">THE BIGGER PICTURE</p>
          <h2>Your website is not just a place to send people. It should help them <span>understand, trust and choose you.</span></h2>
          <p className="intro-note">That takes more than attractive visuals. It takes the right message, a thoughtful journey and the systems that support what happens next.</p>
        </div>
      </section>

      <section className="section wrap" id="services">
        <div className="section-heading">
          <div><p className="section-kicker">WHAT I CAN HELP WITH</p><h2>One partner.<br/><span>Connected capabilities.</span></h2></div>
          <p className="section-description">Whether you need a stronger online presence or a better way to manage the work behind it, we can build the right pieces around your business.</p>
        </div>
        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;
            return <article className="service-card" key={service.no}>
              <div className="service-top"><span>{service.no}</span><Icon size={21}/></div>
              <h3>{service.title}</h3><p>{service.text}</p>
              <ul>{service.items.map(item => <li key={item}><Check size={13}/>{item}</li>)}</ul>
            </article>;
          })}
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="wrap section">
          <div className="section-heading">
            <div><p className="section-kicker">SELECTED PROJECTS</p><h2>Good work should<br/><span>show its thinking.</span></h2></div>
            <p className="section-description">A selection of websites and digital experiences across different industries. Each project starts with the needs of the business and the people it serves.</p>
          </div>
          <div className="projects-grid">
            {projects.map((project) => <article className={`project-card ${project.tone}`} key={project.number}>
              <a href={project.url} target="_blank" rel="noreferrer" className="project-visual" aria-label={`Open ${project.name} website`}>
                <img src={project.image} alt={`${project.name} website screenshot`} loading="lazy"/>
                <span className="project-open"><ArrowUpRight size={18}/></span>
              </a>
              <div className="project-info"><div><span className="project-no">{project.number} / 04</span><h3>{project.name}</h3><p>{project.description}</p><span className="project-type">{project.type}</span></div><a href={project.url} target="_blank" rel="noreferrer" className="round-arrow" aria-label={`Visit ${project.name}`}><ArrowUpRight size={18}/></a></div>
            </article>)}
          </div>
          <p className="work-note">These featured websites are selected from the live portfolio. Project-specific screenshots and verified outcome metrics will be added to the individual case studies as assets are prepared.</p>

          <div className="portfolio-categories">
            <article className="portfolio-category">
              <div className="category-icon"><Workflow size={20}/></div>
              <p className="section-kicker">AUTOMATION & WORKFLOWS</p>
              <h3>Systems that take repetitive work off your plate.</h3>
              <div className="sample-gallery automation-gallery">{automationProjects.map(item => <div className="sample-tile" key={item.title}><img src={item.image} alt={item.title} loading="lazy"/><span>{item.title}</span></div>)}</div>
            </article>
            <article className="portfolio-category">
              <div className="category-icon"><ShoppingBag size={20}/></div>
              <p className="section-kicker">E-COMMERCE & ETSY</p>
              <h3>Store experiences and products built for online selling.</h3>
              <div className="tag-list">{["Shopify store design & redesign","Etsy shop setup and optimisation","Digital planners","Print-on-demand products","Product listings and SEO","Store and order workflows"].map(item => <span key={item}>{item}</span>)}</div>
              <div className="sample-gallery">{ecommerceSamples.map(item => <div className="sample-tile" key={item.title}><img src={item.image} alt={item.title} loading="lazy"/><span>{item.title}</span></div>)}</div>
              <p className="category-footnote">Your existing portfolio states that you have supported over 50 Etsy sellers.</p>
            </article>
            <article className="portfolio-category">
              <div className="category-icon"><PenTool size={20}/></div>
              <p className="section-kicker">GRAPHIC & BRAND DESIGN</p>
              <h3>Visuals that help brands communicate with clarity.</h3>
              <div className="tag-list">{creativeWork.map(item => <span key={item}>{item}</span>)}</div>
              <div className="sample-gallery">{graphicSamples.map(item => <div className="sample-tile" key={item.title}><img src={item.image} alt={item.title} loading="lazy"/><span>{item.title}</span></div>)}</div>
            </article>
            <article className="portfolio-category">
              <div className="category-icon"><Video size={20}/></div>
              <p className="section-kicker">AI VIDEO & CREATIVE PRODUCTION</p>
              <h3>Video content for modern digital brands.</h3>
              <div className="tag-list">{["AI-assisted promotional videos","Explainer and educational videos","Social media video content","Creative production workflows"].map(item => <span key={item}>{item}</span>)}</div>
              <p className="category-footnote">AI video and creative production is available as a service. Video samples can be added to this portfolio as you select the pieces you want to publish.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="wrap about-grid">
          <div className="about-visual portrait-visual"><Image src="/martins.webp" alt="Opara C. Martins, digital specialist" fill priority sizes="(max-width: 700px) 90vw, 45vw" className="portrait-image"/><div className="portrait-overlay"><span>OPARA C. MARTINS</span><span>DIGITAL EXPERIENCE · AUTOMATION · DESIGN</span></div></div>
          <div className="about-copy"><p className="section-kicker">A LITTLE ABOUT ME</p><h2>Good technology should make business feel <em>simpler.</em></h2>
            <p>I&apos;m Opara C. Martins, a digital specialist working across website design, e-commerce, automation and creative technology.</p>
            <p>I enjoy bringing the moving parts together: clarifying the message, shaping the experience, choosing the right tools and making sure the pieces work as a system.</p>
            <p>My approach is practical and collaborative. I want to understand what you are trying to achieve, what is getting in the way and what a useful result looks like for your business.</p>
            <div className="education-note"><span>BACKGROUND</span><b>B.Sc. Mathematics · Obafemi Awolowo University</b><small>HubSpot Academy: Digital Marketing Basics. Additional Udemy training in UI/UX with Figma, email marketing, social media and Shopify.</small></div>
            <div className="social-links">
              <a href="https://www.linkedin.com/in/opara-chima-martins/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16}/><span>LinkedIn</span><ArrowUpRight size={12}/></a>
              <a href="https://www.instagram.com/martins_tech007/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={16}/><span>Instagram</span><ArrowUpRight size={12}/></a>
              <a href="https://web.facebook.com/profile.php?id=100081784960042" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={16}/><span>Facebook</span><ArrowUpRight size={12}/></a>
            </div>
            <a className="text-link" href="#contact">Tell me what you&apos;re building <ArrowUpRight size={16}/></a>
          </div>
        </div>
      </section>

      <section className="section wrap" id="process">
        <div className="section-heading">
          <div><p className="section-kicker">HOW WE WORK</p><h2>Clear thinking.<br/><span>Careful execution.</span></h2></div>
          <p className="section-description">A straightforward process keeps the project focused, collaborative and connected to the outcome that matters.</p>
        </div>
        <div className="process-list">{process.map(([no, title, text]) => <article className="process-row" key={no}><span className="process-no">{no}</span><h3>{title}</h3><p>{text}</p><ArrowUpRight size={19}/></article>)}</div>
      </section>

      <section className="quote-section">
        <div className="wrap quote-inner"><div className="quote-mark">“</div><blockquote>Working with Martins has been enjoyable. He stays in contact throughout the whole process. I appreciate his attention to detail, prompt communication, and overall professionalism on my website. Highly recommended!</blockquote><div className="quote-by"><span className="quote-line"/> <span><b>Misbahudeen</b><small>UPWORK CLIENT</small></span></div></div>
      </section>

      <section className="contact-section" id="contact">
        <div className="wrap contact-grid">
          <div><p className="section-kicker">HAVE A PROJECT IN MIND?</p><h2>Let&apos;s make your next move <em>make sense.</em></h2><p className="contact-lead">Tell me what you are working on, what is not working yet and what you would like to achieve. We can take it from there.</p>
            <div className="contact-actions"><a className="button button-primary" href="mailto:Chimamartins10@gmail.com?subject=Let's%20discuss%20a%20project">Tell me about your project <ArrowUpRight size={17}/></a><a className="text-link" href="https://calendly.com/chimamartins10" target="_blank" rel="noreferrer">Book a consultation <ArrowUpRight size={15}/></a></div>
          </div>
          <div className="contact-details"><div><span>EMAIL</span><a href="mailto:Chimamartins10@gmail.com">Chimamartins10@gmail.com <ArrowUpRight size={15}/></a></div><div><span>PHONE / WHATSAPP</span><a href="https://wa.me/2348144186533" target="_blank" rel="noreferrer">+234 814 418 6533 <ArrowUpRight size={15}/></a></div><div><span>LOCATION</span><p>Nigeria · Available worldwide</p></div><div><span>LET&apos;S CONNECT</span><p>Open to thoughtful projects and collaborations.</p></div></div>
        </div>
      </section>

      <footer className="footer wrap"><a className="brand" href="#top"><span className="brand-mark">M.</span><span>OPARA C. MARTINS</span></a><p>Independent digital partner · Websites, systems & creative technology</p><div className="footer-social"><a href="https://www.linkedin.com/in/opara-chima-martins/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://www.instagram.com/martins_tech007/" target="_blank" rel="noreferrer">Instagram</a><a href="https://web.facebook.com/profile.php?id=100081784960042" target="_blank" rel="noreferrer">Facebook</a></div><a href="#top" className="back-top">BACK TO TOP ↑</a><small>© {new Date().getFullYear()} Opara C. Martins. All rights reserved.</small></footer>
    </main>
  );
}
