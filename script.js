document.addEventListener('DOMContentLoaded', () => {
    
    // ===== LOADER =====
    window.addEventListener('load', () => {
        const loader = document.querySelector('.loader-wrapper');
        setTimeout(() => {
            if (loader) {
                loader.style.opacity = '0';
                loader.style.visibility = 'hidden';
            }
        }, 600);
    });

    // ===== MOBILE MENU =====
    const burgerToggle = document.getElementById('burger-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (burgerToggle && navMenu) {
        burgerToggle.addEventListener('click', () => {
            burgerToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking a link
        const navLinksList = document.querySelectorAll('.nav-links a');
        navLinksList.forEach(link => {
            link.addEventListener('click', () => {
                burgerToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // ===== CUSTOM CURSOR & MOUSE LIGHT =====
    const cursor = document.querySelector('.custom-cursor');
    const mouseLight = document.querySelector('.mouse-light');

    if (cursor && mouseLight) {
        document.addEventListener('mousemove', (e) => {
            window.requestAnimationFrame(() => {
                cursor.style.left = e.clientX + 'px';
                cursor.style.top = e.clientY + 'px';
                
                mouseLight.style.left = e.clientX + 'px';
                mouseLight.style.top = e.clientY + 'px';
            });
        });

        document.addEventListener('mousedown', () => {
            cursor.classList.add('active');
        });

        document.addEventListener('mouseup', () => {
            cursor.classList.remove('active');
        });

        const interactiveElements = document.querySelectorAll('a, button, .bento-item, .feature-item');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('active');
                mouseLight.style.background = 'radial-gradient(circle, rgba(212, 175, 55, 0.1) 0%, transparent 70%)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('active');
                mouseLight.style.background = 'radial-gradient(circle, rgba(212, 175, 55, 0.05) 0%, transparent 70%)';
            });
        });
    }

    // ===== SCROLL PROGRESS & ACTIVE LINKS =====
    const scrollProgress = document.querySelector('.scroll-progress');
    const header = document.querySelector('header');
    const backToTop = document.getElementById('to-top');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        const totalScroll = document.documentElement.scrollTop;
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scroll = `${(totalScroll / windowHeight) * 100}%`;
        
        if (scrollProgress) scrollProgress.style.width = scroll;

        // Header shrink
        if (header) {
            if (window.scrollY > 50) {
                header.style.padding = '10px 0';
                header.style.background = 'rgba(0, 0, 0, 0.95)';
            } else {
                header.style.padding = '20px 0';
                header.style.background = 'rgba(0, 0, 0, 0.8)';
            }
        }

        // Back to top show/hide
        if (backToTop) {
            if (window.scrollY > 500) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        }

        // Active link on scroll
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').slice(1) === current) {
                a.classList.add('active');
            }
        });
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ===== PARALLAX EFFECT =====
    const hero = document.querySelector('.hero');
    const shapes = document.querySelectorAll('.shape');

    if (hero) {
        hero.addEventListener('mousemove', (e) => {
            window.requestAnimationFrame(() => {
                const x = e.clientX / window.innerWidth;
                const y = e.clientY / window.innerHeight;

                shapes.forEach((shape, index) => {
                    const speed = (index + 1) * 15;
                    const xOffset = (0.5 - x) * speed;
                    const yOffset = (0.5 - y) * speed;
                    shape.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
                });
            });
        });
    }

    // ===== REVEAL ANIMATIONS =====
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px'
    });

    reveals.forEach(reveal => {
        observer.observe(reveal);
    });

    // ===== INTERNATIONALIZATION (i18n) =====
    const translations = {
        ar: {
            start_project: 'ابدأ مشروعك',
            nav_home: 'الرئيسية',
            nav_services: 'الخدمات',
            nav_why: 'لماذا نحن',
            nav_contact: 'تواصل معنا',
            hero_badge: 'وكالة أكاديمية فاخرة',
            hero_title_1: 'ارتقِ بمستقبلك',
            hero_title_2: 'الأكاديمي',
            hero_desc: 'نحن لا نتبع المعايير، نحن نصنعها. نقدم حلولاً أكاديمية استثنائية تجمع بين الدقة العلمية والابتكار البصري لتضمن تفوقك المطلق.',
            btn_discover: 'اكتشف خدماتنا',
            btn_expert: 'تحدث مع خبير',
            stat_accuracy: 'دقة أكاديمية',
            stat_support: 'دعم مستمر',
            sub_services: 'الخدمات',
            title_services: 'نطاق أعمالنا',
            desc_services: 'حلول متكاملة مصممة خصيصاً لتلبية طموحاتك الأكاديمية',
            srv_1_title: 'المشاريع الجامعية',
            srv_1_desc: 'من الفكرة إلى التنفيذ، نتولى مشاريع التخرج والمشاريع الفصلية بأعلى درجات الاحترافية والابتكار.',
            srv_2_title: 'البحوث المتقدمة',
            srv_2_desc: 'بحوث علمية رصينة مبنية على مراجع موثوقة وتحليل دقيق خالٍ من الاقتباس.',
            srv_3_title: 'عروض PowerPoint',
            srv_3_desc: 'عروض بصرية مذهلة تحكي قصتك وتجذب انتباه لجان المناقشة.',
            srv_4_title: 'التقارير الأكاديمية',
            srv_4_desc: 'صياغة تقارير دورية وفنية بأسلوب علمي منظم.',
            srv_5_title: 'التكاليف والواجبات',
            srv_5_desc: 'حلول دقيقة وشروحات وافية لجميع التكاليف الجامعية.',
            sub_why: 'لماذا نحن',
            title_why: 'تجاوز التوقعات',
            desc_why: 'نحن ندرك أن مستقبلك الأكاديمي لا يحتمل التجارب. لذلك بنينا منظومة عمل تضمن لك الأمان والتميز في آن واحد.',
            stat_projects: 'مشروع ناجح',
            stat_privacy: 'سرية تامة',
            feat_1_title: 'سرعة خارقة',
            feat_1_desc: 'نلتزم بأدق المواعيد لضمان تسليم عملك قبل الوقت المحدد.',
            feat_2_title: 'أمان مطلق',
            feat_2_desc: 'حقوقك الفكرية وبياناتك الشخصية محمية بأعلى معايير التشفير.',
            feat_3_title: 'جودة لا تضاهى',
            feat_3_desc: 'كل عمل يمر عبر لجان تدقيق لضمان خلوه من أي أخطاء.',
            contact_title: 'هل أنت مستعد لنقل تجربتك الأكاديمية إلى المستوى التالي؟',
            contact_desc: 'تواصل معنا الآن عبر القنوات الرسمية ودعنا نبدأ رحلة التميز.',
            wa: 'واتساب',
            ig: 'انستغرام',
            call: 'اتصال',
            footer_tag: 'ارتقِ بمستقبلك الأكاديمي',
            footer_copy: '© 2026. جميع الحقوق محفوظة.'
        },
        en: {
            start_project: 'Start Project',
            nav_home: 'Home',
            nav_services: 'Services',
            nav_why: 'Why Us',
            nav_contact: 'Contact',
            hero_badge: 'PREMIUM ACADEMIC AGENCY',
            hero_title_1: 'Elevate Your',
            hero_title_2: 'Academic Future',
            hero_desc: 'We don’t follow standards, we create them. We deliver exceptional academic solutions combining scientific precision with visual innovation to guarantee your absolute excellence.',
            btn_discover: 'Our Services',
            btn_expert: 'Talk to Expert',
            stat_accuracy: 'Academic Accuracy',
            stat_support: '24/7 Support',
            sub_services: 'Services',
            title_services: 'Our Scope of Work',
            desc_services: 'Integrated solutions tailored to meet your academic ambitions.',
            srv_1_title: 'University Projects',
            srv_1_desc: 'From concept to execution, we handle graduation and term projects with the highest level of professionalism.',
            srv_2_title: 'Advanced Research',
            srv_2_desc: 'Solid academic research based on reliable sources and precise plagiarism-free analysis.',
            srv_3_title: 'PowerPoint Presentations',
            srv_3_desc: 'Stunning visual presentations that tell your story and captivate discussion committees.',
            srv_4_title: 'Academic Reports',
            srv_4_desc: 'Drafting periodic and technical reports in an organized scientific style.',
            srv_5_title: 'Assignments & Homework',
            srv_5_desc: 'Accurate solutions and thorough explanations for all university assignments.',
            sub_why: 'Why Us',
            title_why: 'Exceeding Expectations',
            desc_why: 'We understand that your academic future is not for experimentation. That’s why we built a system that guarantees safety and excellence.',
            stat_projects: 'Successful Projects',
            stat_privacy: 'Complete Privacy',
            feat_1_title: 'Blazing Fast',
            feat_1_desc: 'We adhere to the strictest deadlines to ensure your work is delivered on time.',
            feat_2_title: 'Absolute Security',
            feat_2_desc: 'Your intellectual property and personal data are protected by the highest standards.',
            feat_3_title: 'Unmatched Quality',
            feat_3_desc: 'Every work passes through auditing committees to ensure it is error-free.',
            contact_title: 'Ready to take your academic experience to the next level?',
            contact_desc: 'Contact us now through official channels and let’s start the journey of excellence.',
            wa: 'WhatsApp',
            ig: 'Instagram',
            call: 'Call Now',
            footer_tag: 'Elevate Your Academic Future',
            footer_copy: '© 2026. All rights reserved.'
        }
    };

    const langToggle = document.getElementById('lang-toggle');
    const body = document.body;
    let currentLang = 'en';

    const updateLanguage = (lang) => {
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        if (lang === 'en') {
            body.classList.remove('lang-ar');
            body.classList.add('lang-en');
            if (langToggle) langToggle.querySelector('.lang-text').textContent = 'AR';
            document.documentElement.setAttribute('dir', 'ltr');
            document.documentElement.setAttribute('lang', 'en');
        } else {
            body.classList.remove('lang-en');
            body.classList.add('lang-ar');
            if (langToggle) langToggle.querySelector('.lang-text').textContent = 'EN';
            document.documentElement.setAttribute('dir', 'rtl');
            document.documentElement.setAttribute('lang', 'ar');
        }
        
        currentLang = lang;
    };

    if (langToggle) {
        langToggle.addEventListener('click', () => {
            const newLang = currentLang === 'ar' ? 'en' : 'ar';
            updateLanguage(newLang);
        });
    }

    // Initialize with English
    updateLanguage('en');
});

