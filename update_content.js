const fs = require('fs');

// Index.html updates
let indexContent = fs.readFileSync('index.html', 'utf8');

// Hero
indexContent = indexContent.replace(
    /Trusted Corporate <br><span class="text-primary glow-text">Solutions<\/span>/g,
    'Trusted Corporate <br><span class="text-primary glow-text">Solutions Since 2009</span>'
);
indexContent = indexContent.replace(
    /Elevating Chennai's corporate landscape with precision-engineered industrial hygiene, safety, and specialized chemical solutions for over a decade./g,
    'Serving Chennai’s corporate sector with premium hygiene, safety, industrial, and customized apparel solutions.'
);
indexContent = indexContent.replace(/>\s*GET_PORTFOLIO_DATA\s*<\/a>/g, '>View Solutions</a>');
indexContent = indexContent.replace(/>\s*INIT_EXPERT_TALK\s*<\/a>/g, '>Contact Us</a>');
indexContent = indexContent.replace(/class="hidden md:inline-block inline-block border/g, 'class="hidden md:inline-block border'); // fixing a minor duplicate class

// Trust Strip
indexContent = indexContent.replace(/3M_AUTHORIZED_PARTNER/g, 'Authorized 3M Dealer');
indexContent = indexContent.replace(/KIMBERLY-CLARK_PROFESSIONAL/g, 'Kimberly-Clark Professional Distributor');
indexContent = indexContent.replace(/DEEPAK_FERTILIZERS/g, 'Deepak Fertilizers Distributor');

// About Preview
indexContent = indexContent.replace(
    /Aspire Corporation has stood as a beacon of reliability for Chennai’s industrial and corporate giants. We don't just supply products; we curate operational excellence through strategic sourcing and technical expertise./g,
    'Aspire Corporation has been in business since 2009, serving the Chennai corporate sector with high quality industrial and corporate solutions. We have built a reputation for outstanding customer service, high customer retention, reliable supply and support, and long-term corporate relationships.'
);

// Core Competencies
indexContent = indexContent.replace(
    /Premium washroom management and sanitation systems for high-traffic corporate spaces./g,
    'Professional hygiene systems for corporate, healthcare, hospitality, and industrial environments.'
);
indexContent = indexContent.replace(
    /PPE and industrial safety gear adhering to international safety standards./g,
    'Industrial safety and anti-skid solutions designed for workplace protection and operational safety.'
);
indexContent = indexContent.replace(
    /Performance-driven chemical compounds for manufacturing and maintenance./g,
    'Reliable specialty chemical supply solutions for industrial and manufacturing sectors.'
);
indexContent = indexContent.replace(
    /Bespoke corporate identity through premium uniforms and workwear design./g,
    'Corporate apparel and uniform solutions with customized branding options.'
);

// CTA Section
indexContent = indexContent.replace(/>\s*Request a Proposal\s*<\/a>/g, '>Request a Consultation</a>');
indexContent = indexContent.replace(/>\s*Our Product Catalog\s*<\/a>/g, '>Get Product Information</a>');

fs.writeFileSync('index.html', indexContent, 'utf8');

// Global Footer Updates
const files = ['index.html', 'about.html', 'products.html', 'industries.html', 'apparel.html', 'contact.html'];
files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // Address & Phone
    content = content.replace(/Industrial Estate, Guindy<br>\s*Chennai, Tamil Nadu 600032/g, 'No 15, Chetty Street<br>Kil Ayanambakkam<br>Chennai – 600095');
    content = content.replace(/Industrial Estate, Guindy<br>Chennai, TN 600032/g, 'No 15, Chetty Street<br>Kil Ayanambakkam<br>Chennai – 600095');
    content = content.replace(/Industrial Estate, Guindy<br>Chennai, Tamil Nadu 600032/g, 'No 15, Chetty Street<br>Kil Ayanambakkam<br>Chennai – 600095');
    
    content = content.replace(/P_PH: \+91 44 2200 4455/g, 'P_PH: 9500053079');
    content = content.replace(/E_ML: solutions@aspirecorp.in/g, 'E_ML: support@customapparel.in');
    content = content.replace(/tel:\+914422004455/g, 'tel:9500053079');
    content = content.replace(/mailto:solutions@aspirecorp.in/g, 'mailto:support@customapparel.in');
    
    fs.writeFileSync(file, content, 'utf8');
});

// About.html updates
let aboutContent = fs.readFileSync('about.html', 'utf8');
aboutContent = aboutContent.replace(/Engineering <span class="text-primary glow-text">Excellence<\/span>/g, 'Building Reliable <span class="text-primary glow-text">Corporate Partnerships</span> Since 2009');
aboutContent = aboutContent.replace(
    /Since 2009, we've been the silent gears powering Chennai's most demanding corporate environments with specialized industrial solutions./g,
    'Aspire Corporation has consistently delivered trusted industrial, hygiene, safety, and corporate supply solutions to businesses across Chennai.'
);

// Stats section update
aboutContent = aboutContent.replace(
    /<div class="text-4xl font-headline font-bold text-white mb-2">15k\+<\/div>\s*<div class="text-\[10px\] font-headline text-primary tracking-widest uppercase">Deployments<\/div>/g,
    '<div class="text-4xl font-headline font-bold text-white mb-2">99%</div>\n                    <div class="text-[10px] font-headline text-primary tracking-widest uppercase">Client_Retention</div>'
);
aboutContent = aboutContent.replace(
    /<div class="text-4xl font-headline font-bold text-white mb-2">500\+<\/div>\s*<div class="text-\[10px\] font-headline text-primary tracking-widest uppercase">Corporate_Clients<\/div>/g,
    '<div class="text-4xl font-headline font-bold text-white mb-2">14+</div>\n                    <div class="text-[10px] font-headline text-primary tracking-widest uppercase">Years_Experience</div>'
);

// Mission & Values -> Why Aspire
aboutContent = aboutContent.replace(
    /Our mission is to establish uncompromised safety and hygiene protocols across the industrial sector. We believe that a secure workspace is the foundation of corporate productivity./g,
    'Aspire Corporation has been serving the Chennai corporate sector since 2009 with a focus on quality products and outstanding service. We have built a reputation for customer-focused solutions and long-term customer relationships.'
);
aboutContent = aboutContent.replace(
    /By leveraging partnerships with global leaders like 3M and Kimberly-Clark, we don't just supply products; we deploy integrated operational systems tailored to scale./g,
    'Our core strengths include being authorized distributors for global brands, providing reliable support, utilizing our deep industry expertise, and maintaining excellent customer retention through corporate-focused solutions.'
);
aboutContent = aboutContent.replace(/>\s*Access Contact Terminal\s*<\/a>/g, '>Connect With Our Team</a>');

fs.writeFileSync('about.html', aboutContent, 'utf8');

// Products.html updates
let productsContent = fs.readFileSync('products.html', 'utf8');
productsContent = productsContent.replace(/Industrial <span class="text-primary glow-text">Solutions<\/span> Catalog/g, 'Industrial & Corporate <span class="text-primary glow-text">Product Solutions</span>');
productsContent = productsContent.replace(
    /Engineered for durability, designed for compliance. Explore our precision-curated inventory of corporate hygiene and safety assets./g,
    'Comprehensive hygiene, safety, chemical, and workplace solutions for Chennai’s corporate and industrial sectors.'
);

// Hygiene
productsContent = productsContent.replace(
    /Touchless automated soap and sanitizer dispensing units for high-traffic zones./g,
    'Washroom hygiene and Kitchen hygiene solutions for corporate environments.'
);
productsContent = productsContent.replace(
    /Heavy-duty absorptive materials for precision machinery cleaning and maintenance./g,
    'Industrial hygiene products and professional cleaning systems.'
);

// Safety
productsContent = productsContent.replace(
    /N95 particulate respirators and reusable half-facepiece respiratory systems./g,
    'Innovative workplace safety and infrastructure solutions including Anti-skid tapes.'
);
productsContent = productsContent.replace(
    /Anti-fog, impact-resistant safety goggles tailored for chemical and manufacturing zones./g,
    'High-quality Matting solutions for corporate and industrial entrances.'
);
productsContent = productsContent.replace(
    /High-decibel attenuation earmuffs and reusable earplugs for heavy machinery operators./g,
    'Sun control films and advanced safety installations.'
);

// Chemicals
productsContent = productsContent.replace(
    /High-purity solvents for manufacturing processes./g,
    'Specialty chemicals and Industrial chemical supply.'
);
productsContent = productsContent.replace(
    /Heavy-duty degreasers and machine cleaning compounds./g,
    'Exclusive IPA distribution for the Chennai region.'
);

fs.writeFileSync('products.html', productsContent, 'utf8');

// Industries.html updates
let industriesContent = fs.readFileSync('industries.html', 'utf8');
industriesContent = industriesContent.replace(
    /Industry <span class="text-primary glow-text">Ecosystems<\/span>/g,
    'Solutions Across <span class="text-primary glow-text">Multiple Industries</span>'
);
industriesContent = industriesContent.replace(
    /Deploying tailored operational hygiene and safety networks across highly specialized corporate sectors./g,
    'Aspire Corporation supports businesses across Chennai with specialized industrial, hygiene, and workplace solutions.'
);
industriesContent = industriesContent.replace(
    /High-density corporate environments requiring continuous hygiene maintenance without disrupting operations./g,
    'Focus on corporate hygiene, facility safety, and customized apparel.'
);
industriesContent = industriesContent.replace(
    /Heavy industrial zones requiring robust safety gear and specialized chemical cleaning agents./g,
    'Focus on industrial chemicals, safety products, and anti-skid solutions.'
);
industriesContent = industriesContent.replace(
    /Zero-tolerance environments demanding sterile conditions and clinical-grade hygiene./g,
    'Focus on professional hygiene systems and operational cleanliness.'
);
industriesContent = industriesContent.replace(
    /Guest-facing areas where aesthetic presentation is as important as deep cleaning./g,
    'Focus on washroom hygiene, kitchen hygiene, and safety solutions.'
);

fs.writeFileSync('industries.html', industriesContent, 'utf8');

// Apparel.html updates
let apparelContent = fs.readFileSync('apparel.html', 'utf8');
apparelContent = apparelContent.replace(
    /Corporate <span class="text-primary glow-text">Identity<\/span> Wear/g,
    'Customized Corporate <span class="text-primary glow-text">Apparel Solutions</span>'
);
apparelContent = apparelContent.replace(
    /Unify your workforce with premium custom apparel. Engineered for comfort, designed for professional impact./g,
    'Premium customized apparel and branding solutions for businesses and corporate teams.'
);
apparelContent = apparelContent.replace(
    /Polo & Round Neck/g,
    'Premium T-Shirts'
);
apparelContent = apparelContent.replace(
    /Executive Wear/g,
    'Formal Corporate Shirts'
);
apparelContent = apparelContent.replace(
    /Industrial & Staff/g,
    'Corporate Uniforms'
);
apparelContent = apparelContent.replace(
    /Winter & Tech Wear/g,
    'Branded Hoodies'
);
apparelContent = apparelContent.replace(
    /Branded Headwear/g,
    'Custom Caps'
);
apparelContent = apparelContent.replace(
    /High-durability ink systems for bulk orders./g,
    'Bulk apparel supply and corporate branding services.'
);
apparelContent = apparelContent.replace(
    /Premium textured branding for formal and executive wear./g,
    'Custom logo printing and embroidered team apparel solutions.'
);

fs.writeFileSync('apparel.html', apparelContent, 'utf8');

// Contact.html updates
let contactContent = fs.readFileSync('contact.html', 'utf8');
contactContent = contactContent.replace(
    /Initialize <span class="text-primary glow-text">Connection<\/span>/g,
    'Connect With <span class="text-primary glow-text">Aspire Corporation</span>'
);
contactContent = contactContent.replace(
    /ID_First_Name \*/g,
    'Name *'
);
contactContent = contactContent.replace(
    /<div class="space-y-2">\s*<label for="lastName".*?<\/div>\s*<\/div>/s,
    '</div>' // Removing last name field to just have Name
);
contactContent = contactContent.replace(
    /id="firstName" name="firstName"/g,
    'id="name" name="name"'
);
contactContent = contactContent.replace(
    /Corporate_Entity/g,
    'Company Name'
);
contactContent = contactContent.replace(
    /Comm_Phone/g,
    'Phone Number'
);
contactContent = contactContent.replace(
    /Comm_Email \*/g,
    'Email Address *'
);
contactContent = contactContent.replace(
    /Sector_Interest/g,
    'Requirement'
);
contactContent = contactContent.replace(
    /Data_Payload \*/g,
    'Additional Details'
);
contactContent = contactContent.replace(
    /LAT: 13.0068 \| LNG: 80.2206/g,
    'Kil Ayanambakkam, Chennai'
);

fs.writeFileSync('contact.html', contactContent, 'utf8');

console.log('Content updates complete.');
