tailwind.config = {
    theme: {
        extend: {
            colors: {
                brand: {
                    blue: '#0f172a', // Slate 900
                    gold: '#fbbf24', // Amber 400
                    accent: '#f59e0b', // Amber 500
                    light: '#f8fafc',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                heading: ['Oswald', 'sans-serif'],
            }
        }
    }
}

const businessInfo = {
    name: "Cornerstone Electrical Co",
    phone: "+234(0)7068574490",
    email: "info@cornerstoneelectrical.ng",
    cta: "Get a Free Quote Now"
};

const services = [
    { id: "wiring", title: "Electrical Wiring & Rewiring", icon: "fa-network-wired", shortDesc: "Complete residential and commercial wiring solutions ensuring safety and compliance.", fullDesc: "Our certified experts handle full-scale building wiring, renovation rewiring, and circuit upgrades. We use high-grade Nigerian cabling standards to prevent fire hazards and ensure longevity.", benefits: ["NIST Certified Materials", "Reduced Fire Risk", "Energy Efficient Layouts", "25-Year Warranty on Workmanship"] },
    { id: "fault-detection", title: "Fault Detection & Repairs", icon: "fa-magnifying-glass-chart", shortDesc: "Advanced troubleshooting to fix flickering lights, tripping breakers, and power failures.", fullDesc: "Experiencing shocks, burning smells, or constant power trips? Our advanced diagnostic tools pinpoint the exact location of the fault within walls or panels without unnecessary damage to your property.", benefits: ["Rapid Response", "Advanced Diagnostic Tools", "Transparent Pricing", "Preventative Solutions"] },
    { id: "inverter", title: "Inverter & Backup Power", icon: "fa-battery-full", shortDesc: "Stay powered up 24/7 with professional inverter and solar installation services.", fullDesc: "In Lagos, steady power is luxury. We install robust Inverter and Solar backup systems tailored to your load requirements.", benefits: ["Load Analysis Included", "Seamless Switchover", "Battery Maintenance", "Surge Protection"] },
    { id: "lighting", title: "Lighting Installation", icon: "fa-lightbulb", shortDesc: "Modern aesthetic lighting, chandeliers, and energy-saving LED upgrades.", fullDesc: "Transform your space with our lighting solutions. We install recessed lighting, chandeliers, security floodlights, and smart lighting systems.", benefits: ["Energy Saving LEDs", "Smart Home Integration", "Interior & Exterior", "Aesthetic Design"] },
    { id: "inspection", title: "Safety Inspection", icon: "fa-shield-halved", shortDesc: "Comprehensive electrical audits to keep your family and employees safe.", fullDesc: "Don't wait for an accident. Our 50-point safety inspection checks earthing, load balance, and cable integrity.", benefits: ["Official Safety Report", "Earthing Test", "Load Balancing", "Compliance Check"] }
];

const areas = [
    { id: "falomo", name: "Falomo", desc: "Expert electrical services for high-rise apartments and offices in Falomo." },
    { id: "ikoyi", name: "Ikoyi", desc: "Premium electrical maintenance for luxury estates and businesses in Ikoyi." },
    { id: "victoria-island", name: "Victoria Island", desc: "Commercial and residential electrical solutions for the heart of VI." },
    { id: "obalende", name: "Obalende", desc: "Rapid response electricians serving Obalende and surroundings." },
    { id: "dolphin-estate", name: "Dolphin Estate", desc: "Specialized rewiring and maintenance for Dolphin Estate residents." },
    { id: "lekki-phase-1", name: "Lekki Phase 1", desc: "Modern lighting and inverter setups for Lekki Phase 1 homes." }
];

const testimonials = [
    { name: "Chinedu O.", location: "Lekki Phase 1", text: "Cornerstone fixed my inverter setup that two other electricians failed to repair." },
    { name: "Sarah A.", location: "Ikoyi", text: "We hired them for a full rewiring. They finished on time and the safety standards were impressive." },
    { name: "Tunde B.", location: "Victoria Island", text: "The best commercial electricians in Lagos. Response time is excellent." }
];

const CommonComponents = {
    LeadForm: (servicePref = "", areaPref = "") => `
        <div class="bg-white p-8 rounded-xl shadow-2xl border-t-4 border-brand-gold animate-on-scroll">
            <h3 class="text-2xl font-bold mb-2 text-brand-blue">Get Your Free Quote</h3>
            <p class="text-gray-500 mb-6">Fill out the form below and we will call you back immediately.</p>
            <form onsubmit="handleFormSubmit(event)" class="space-y-4 lead-quote-form">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input type="text" name="fullName" required class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 outline-none transition">
                </div>
                <div class="grid grid-cols-2 gap-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                        <input type="tel" name="phone" required placeholder="080..." class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 outline-none transition">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Email <span class="text-gray-400 font-normal">(Optional)</span></label>
                        <input type="email" name="email" class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20 outline-none transition">
                    </div>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Service Needed</label>
                    <select name="service" required class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-gold outline-none bg-white">
                        <option value="">Select a Service</option>
                        ${services.map(s => `<option value="${s.title}" ${servicePref === s.title ? 'selected' : ''}>${s.title}</option>`).join('')}
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Location</label>
                    <select name="location" required class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-gold outline-none bg-white">
                        <option value="">Select Area</option>
                        ${areas.map(a => `<option value="${a.name}" ${areaPref === a.name ? 'selected' : ''}>${a.name}</option>`).join('')}
                        <option value="Other">Other</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Message</label>
                    <textarea name="message" required rows="3" placeholder="Tell us about your project..." class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-brand-gold outline-none transition"></textarea>
                </div>
                <button type="submit" class="w-full bg-brand-gold hover:bg-brand-accent text-brand-blue font-bold py-4 rounded-lg text-lg transition shadow-lg transform hover:-translate-y-1">
                    ${businessInfo.cta}
                </button>
            </form>
        </div>
    `,
    Hero: (title, subtitle, bgImage = "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop") => `
        <section class="relative h-[60vh] min-h-[500px] flex items-center justify-center text-white overflow-hidden">
            <div class="absolute inset-0 bg-slate-900/70 z-10"></div>
            <div class="absolute inset-0 bg-cover bg-center z-0 scale-110 animate-slow-zoom" style="background-image: url('${bgImage}');"></div>
            <div class="container mx-auto px-6 relative z-20 text-center">
                <h1 class="text-4xl md:text-6xl font-heading font-bold mb-4 gs-reveal-y">${title}</h1>
                <p class="text-xl md:text-2xl text-slate-200 mb-8 max-w-2xl mx-auto gs-reveal-y">${subtitle}</p>
                <button onclick="router.navigate('contact')" class="bg-brand-gold hover:bg-brand-accent text-brand-blue font-bold py-3 px-8 rounded-full text-lg transition gs-reveal-y">
                    ${businessInfo.cta}
                </button>
            </div>
        </section>
    `
};

const Pages = {
    home: () => `
        <section class="relative min-h-screen flex items-center pt-20">
            <div class="absolute inset-0 z-0">
                <img src="https://images.unsplash.com/photo-1558402529-d2638a7023e9?q=80&w=2070&auto=format&fit=crop" class="w-full h-full object-cover" alt="Electrician Background">
                <div class="absolute inset-0 bg-gradient-to-r from-brand-blue via-brand-blue/90 to-brand-blue/60"></div>
            </div>
            <div class="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                <div class="text-white space-y-6">
                    <div class="inline-block bg-brand-gold/20 text-brand-gold px-4 py-1 rounded-full text-sm font-bold border border-brand-gold/50 gs-reveal-x">
                        #1 RATED ELECTRICIAN IN LAGOS
                    </div>
                    <h1 class="text-5xl md:text-7xl font-heading font-bold leading-tight gs-reveal-x">
                        Expert Electrical <br><span class="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-yellow-200">Solutions</span> You Can Trust.
                    </h1>
                    <p class="text-xl text-slate-300 max-w-lg gs-reveal-x">
                        From Falomo to Lekki, we provide safe, certified, and reliable electrical repairs and installations. 
                    </p>
                    <div class="flex flex-col sm:flex-row gap-4 gs-reveal-x">
                        <button onclick="router.navigate('contact')" class="bg-brand-gold hover:bg-brand-accent text-brand-blue font-bold py-4 px-8 rounded-full text-lg transition shadow-lg text-center">
                            ${businessInfo.cta}
                        </button>
                        <button onclick="router.navigate('services')" class="bg-transparent border-2 border-white hover:bg-white hover:text-brand-blue text-white font-bold py-4 px-8 rounded-full text-lg transition text-center">
                            View Services
                        </button>
                    </div>
                </div>
                <div class="hidden lg:block relative gs-reveal-zoom">
                   ${CommonComponents.LeadForm()}
                </div>
            </div>
        </section>
        <!-- Services Preview -->
        <section class="py-20 bg-white">
            <div class="container mx-auto px-6">
                <div class="text-center mb-16 max-w-3xl mx-auto gs-reveal-y">
                    <h2 class="text-4xl font-heading font-bold text-brand-blue mb-4">Our Core Services</h2>
                    <p class="text-gray-600">Professional electrical solutions tailored for Lagos homes and businesses.</p>
                </div>
                <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    ${services.slice(0, 3).map((s, i) => `
                        <div class="bg-slate-50 p-8 rounded-xl border border-slate-100 hover:shadow-xl transition group gs-reveal-up" style="transition-delay: ${i * 100}ms">
                            <div class="w-14 h-14 bg-brand-blue text-brand-gold rounded-lg flex items-center justify-center text-2xl mb-6 group-hover:bg-brand-gold group-hover:text-brand-blue transition">
                                <i class="fa-solid ${s.icon}"></i>
                            </div>
                            <h3 class="text-xl font-bold mb-3 text-slate-800">${s.title}</h3>
                            <p class="text-gray-600 mb-6">${s.shortDesc}</p>
                            <a href="#" onclick="router.navigate('service', '${s.id}')" class="text-brand-blue font-bold flex items-center gap-2 hover:gap-3 transition">Learn More <i class="fa-solid fa-arrow-right text-brand-gold"></i></a>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>
        <!-- Review Section -->
         <section class="py-20 bg-slate-50">
            <div class="container mx-auto px-6">
                <h2 class="text-4xl font-heading font-bold text-center text-brand-blue mb-16 gs-reveal-y">What Our Clients Say</h2>
                <div class="grid md:grid-cols-3 gap-8">
                    ${testimonials.map((t, i) => `
                        <div class="bg-white p-8 rounded-xl shadow-lg border-b-4 border-brand-gold gs-reveal-up" style="transition-delay: ${i * 150}ms">
                            <div class="flex text-brand-gold mb-4">
                                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                            </div>
                            <p class="text-gray-600 mb-6 italic">"${t.text}"</p>
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-brand-blue">${t.name.charAt(0)}</div>
                                <div>
                                    <h4 class="font-bold text-sm">${t.name}</h4>
                                    <p class="text-xs text-gray-400">${t.location}</p>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>
    `,

    services: () => `
        ${CommonComponents.Hero("Our Expert Services", "Comprehensive electrical solutions tailored for safety and efficiency.")}
        <section class="py-20 bg-white">
            <div class="container mx-auto px-6">
                <div class="grid md:grid-cols-2 gap-12">
                    ${services.map((s, i) => `
                        <div class="flex gap-6 items-start gs-reveal-up">
                            <div class="w-16 h-16 bg-brand-light rounded-xl flex items-center justify-center text-3xl text-brand-accent shrink-0 shadow-sm">
                                <i class="fa-solid ${s.icon}"></i>
                            </div>
                            <div>
                                <h3 class="text-2xl font-bold text-brand-blue mb-2">${s.title}</h3>
                                <p class="text-gray-600 mb-4">${s.shortDesc}</p>
                                <button onclick="router.navigate('service', '${s.id}')" class="text-brand-blue font-bold hover:text-brand-accent transition">View Details &rarr;</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>
    `,

    serviceDetail: (id) => {
        const s = services.find(x => x.id === id);
        if (!s) return Pages.services();
        return `
            ${CommonComponents.Hero(s.title, "Professional Electrical Service by Cornerstone Co.")}
            <section class="py-20 bg-white">
                <div class="container mx-auto px-6 grid lg:grid-cols-3 gap-12">
                    <div class="lg:col-span-2">
                        <h2 class="text-3xl font-heading font-bold text-brand-blue mb-6 gs-reveal-y">About This Service</h2>
                        <p class="text-lg text-gray-600 mb-8 leading-relaxed gs-reveal-y">${s.fullDesc}</p>
                        <div class="grid md:grid-cols-2 gap-4 mb-8">
                            ${s.benefits.map(b => `<div class="bg-brand-light p-4 rounded-lg flex items-center gap-3 gs-reveal-x"><i class="fa-solid fa-check-circle text-brand-gold text-xl"></i><span class="font-medium text-gray-700">${b}</span></div>`).join('')}
                        </div>
                    </div>
                    <div class="gs-reveal-zoom">
                        ${CommonComponents.LeadForm(s.title)}
                    </div>
                </div>
            </section>
        `;
    },

    areas: () => `
        ${CommonComponents.Hero("Areas We Serve", "Delivering Power Solutions Across Lagos Island & Environs.")}
        <section class="py-20 bg-white">
            <div class="container mx-auto px-6">
                <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    ${areas.map((a, i) => `
                        <div class="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer gs-reveal-up" onclick="router.navigate('area', '${a.id}')">
                            <div class="absolute inset-0 bg-brand-blue/90 z-10"></div>
                            <div class="relative z-20 p-8 h-full flex flex-col justify-between min-h-[250px] transition duration-300 transform group-hover:-translate-y-2">
                                <div><h3 class="text-2xl font-bold text-white mb-2 border-b border-brand-gold/30 pb-2">${a.name}</h3><p class="text-slate-300 text-sm">${a.desc}</p></div>
                                <div class="flex items-center gap-2 text-brand-gold font-bold text-sm mt-4">View Area Services <i class="fa-solid fa-arrow-right group-hover:translate-x-1 transition"></i></div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>
    `,

    areaDetail: (id) => {
        const a = areas.find(x => x.id === id);
        if (!a) return Pages.areas();
        return `
            ${CommonComponents.Hero(`Electrician in ${a.name}`, `Your Local Electrical Experts serving ${a.name}, Lagos.`)}
            <section class="py-20 bg-white">
                <div class="container mx-auto px-6 grid lg:grid-cols-3 gap-12">
                    <div class="lg:col-span-2">
                        <h2 class="text-3xl font-heading font-bold text-brand-blue mb-6">Electrical Services in ${a.name}</h2>
                        <p class="text-lg text-gray-600 mb-6">Cornerstone Electrical Co provides fast, local response to residents and businesses in ${a.name}.</p>
                        <div class="grid md:grid-cols-2 gap-4 mb-8">
                            ${services.map(s => `<div class="flex items-center gap-3 p-3 bg-slate-50 rounded border hover:border-brand-gold transition"><i class="fa-solid ${s.icon} text-brand-accent"></i><span class="font-medium text-slate-700">${s.title}</span></div>`).join('')}
                        </div>
                    </div>
                    <div class="gs-reveal-zoom">
                        ${CommonComponents.LeadForm("", a.name)}
                    </div>
                </div>
            </section>
        `;
    },

    about: () => `
        ${CommonComponents.Hero("About Cornerstone", "Building Trust Through Electrical Excellence.")}
        <section class="py-20 bg-white">
            <div class="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
                <div class="gs-reveal-x">
                    <h2 class="text-3xl font-heading font-bold text-brand-blue mb-6">Our Mission</h2>
                    <p class="text-lg text-gray-600 mb-4">Cornerstone Electrical Co was founded to bridge the gap between technical expertise and customer service in Lagos.</p>
                    <div class="grid grid-cols-2 gap-6 mt-8 mb-8">
                        <div class="text-center p-4 bg-brand-light rounded-lg"><div class="text-3xl font-bold text-brand-gold mb-1">500+</div><div class="text-sm text-gray-600">Projects Completed</div></div>
                        <div class="text-center p-4 bg-brand-light rounded-lg"><div class="text-3xl font-bold text-brand-gold mb-1">100%</div><div class="text-sm text-gray-600">Safety Rating</div></div>
                    </div>
                    <img src="https://image2url.com/r2/default/images/1769175938977-2d67c810-1bb8-41b2-9e5c-2c61c8d4b5e0.png" class="rounded-xl shadow-lg w-full h-64 object-cover" alt="Electrician Working">
                </div>
                <div class="relative gs-reveal-zoom">
                    <img src="https://image2url.com/r2/default/images/1769176057857-ec6a7a84-cd23-430b-9f91-697af8da13f3.png" class="rounded-xl shadow-2xl" alt="About Us">
                </div>
            </div>
        </section>
    `,

    contact: () => `
        ${CommonComponents.Hero("Contact Us", "We are ready to help. Get in touch today.")}
        <section class="py-20 bg-white">
            <div class="container mx-auto px-6">
                <div class="grid lg:grid-cols-2 gap-12">
                    <div class="gs-reveal-x">
                        <h2 class="text-3xl font-heading font-bold text-brand-blue mb-6">Get In Touch</h2>
                        <p class="text-gray-600 mb-8">Have an electrical emergency? Need a quote for a new project? Contact us using the details below.</p>
                        <div class="space-y-6">
                            <div class="flex items-center gap-4"><div class="w-12 h-12 bg-brand-blue text-white rounded-full flex items-center justify-center text-xl"><i class="fa-solid fa-phone"></i></div><div><h4 class="font-bold text-gray-800">Phone</h4><a href="tel:${businessInfo.phone}" class="text-brand-accent font-bold text-lg">${businessInfo.phone}</a></div></div>
                            <div class="flex items-center gap-4"><div class="w-12 h-12 bg-brand-blue text-white rounded-full flex items-center justify-center text-xl"><i class="fa-solid fa-envelope"></i></div><div><h4 class="font-bold text-gray-800">Email</h4><a href="mailto:${businessInfo.email}" class="text-brand-accent text-lg">${businessInfo.email}</a></div></div>
                        </div>
                    </div>
                    <div class="gs-reveal-up">
                        ${CommonComponents.LeadForm()}
                    </div>
                </div>
            </div>
        </section>
    `
};

const router = {
    init: () => {
        router.populateNav();
        router.navigate('home');
        router.setupMobileMenu();
    },
    populateNav: () => {
        const serviceList = document.getElementById('nav-services-list');
        services.forEach(s => {
            const link = document.createElement('a');
            link.href = "#";
            link.className = "block px-6 py-2 hover:bg-slate-50 text-sm text-gray-600 hover:text-brand-blue transition";
            link.textContent = s.title;
            link.onclick = (e) => { e.preventDefault(); router.navigate('service', s.id); };
            serviceList.appendChild(link);
        });
        const areaList = document.getElementById('nav-areas-list');
        areas.forEach(a => {
            const link = document.createElement('a');
            link.href = "#";
            link.className = "block px-6 py-2 hover:bg-slate-50 text-sm text-gray-600 hover:text-brand-blue transition";
            link.textContent = a.name;
            link.onclick = (e) => { e.preventDefault(); router.navigate('area', a.id); };
            areaList.appendChild(link);
        });
    },
    navigate: (page, id = null) => {
        const app = document.getElementById('app');
        window.scrollTo(0, 0);
        document.getElementById('mobile-menu').classList.remove('active');
        if (page === 'home') app.innerHTML = Pages.home();
        else if (page === 'services') app.innerHTML = Pages.services();
        else if (page === 'service') app.innerHTML = Pages.serviceDetail(id);
        else if (page === 'areas') app.innerHTML = Pages.areas();
        else if (page === 'area') app.innerHTML = Pages.areaDetail(id);
        else if (page === 'about') app.innerHTML = Pages.about();
        else if (page === 'contact') app.innerHTML = Pages.contact();
        setTimeout(initGSAP, 100);
    },
    setupMobileMenu: () => {
        const btn = document.getElementById('mobile-menu-btn');
        const close = document.getElementById('close-menu-btn');
        const menu = document.getElementById('mobile-menu');
        btn.onclick = () => menu.classList.add('active');
        close.onclick = () => menu.classList.remove('active');
    }
};

// --- FORM & MODAL HANDLERS ---
function handleFormSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const submitButton = form.querySelector('button[type="submit"]');

    // Visual feedback
    submitButton.disabled = true;
    submitButton.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin mr-2"></i> Sending...';

    // Send to FormSubmit.co
    fetch("https://formsubmit.co/ajax/tayomuhammad10@gmail.com", {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
    })
        .then(response => response.json())
        .then(data => {
            showSuccessModal();
            form.reset();
        })
        .catch(error => {
            console.log(error);
            alert('Something went wrong. Please try again or call us directly.');
        })
        .finally(() => {
            submitButton.disabled = false;
            submitButton.innerHTML = businessInfo.cta;
        });
}

function showSuccessModal() {
    const modal = document.getElementById('success-modal');
    const content = document.getElementById('success-modal-content');
    modal.classList.remove('opacity-0', 'pointer-events-none');
    content.classList.remove('scale-95');
    content.classList.add('scale-100');
}

function closeSuccessModal() {
    const modal = document.getElementById('success-modal');
    const content = document.getElementById('success-modal-content');
    modal.classList.add('opacity-0', 'pointer-events-none');
    content.classList.remove('scale-100');
    content.classList.add('scale-95');
}

// --- ANIMATIONS ---
function initGSAP() {
    ScrollTrigger.getAll().forEach(t => t.kill());
    gsap.registerPlugin(ScrollTrigger);

    const revealUp = document.querySelectorAll('.gs-reveal-up');
    revealUp.forEach(el => {
        gsap.fromTo(el, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%" } });
    });

    const revealX = document.querySelectorAll('.gs-reveal-x');
    revealX.forEach(el => {
        gsap.fromTo(el, { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%" } });
    });

    const revealY = document.querySelectorAll('.gs-reveal-y');
    revealY.forEach(el => {
        gsap.fromTo(el, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%" } });
    });

    const zoomEls = document.querySelectorAll('.gs-reveal-zoom');
    zoomEls.forEach(el => {
        gsap.fromTo(el, { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 1, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 80%" } });
    });

    const slowZoom = document.querySelectorAll('.animate-slow-zoom');
    slowZoom.forEach(el => {
        gsap.to(el, { scale: 1.0, duration: 20, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    });
    ScrollTrigger.refresh();
}

document.addEventListener('DOMContentLoaded', router.init);
