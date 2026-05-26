/**
 * ==========================================================================
 * أمانة الاتصالات وتكنولوجيا المعلومات - حزب حماة الوطن
 * ملف المحركات والتأثيرات التفاعلية الفاخرة (Core Script Engine) - نسخة آمنة ومطورة
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // إعداد الروابط والمتغيرات الأساسية
    const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSfuY6yHFXz81H7hZCcL7_Dcnt2EfvIdLCd2fo0o672RrnwTgQ/viewform?usp=sf_link";
  
    // تشغيل الأنظمة الفرعية للموقع
    initPreloader();
    initParticleEngine(); // النسخة المحدثة الآمنة تماماً
    initScrollReveal();   // النسخة المطورة لضمان إظهار الأقسام
    initCounterEngine();
    initNavigationHighlighter();

    // ربط حدث الضغط على زر الانضمام العملاق
    const btnJoinForm = document.getElementById("btnJoinForm");
    if (btnJoinForm) {
        btnJoinForm.addEventListener("click", () => {
            window.open(GOOGLE_FORM_URL, "_blank");
        });
    }

    /**
     * 1. محرك شاشة التحميل الذكية والتأثير الآلي للكتابة
     */
    function initPreloader() {
        const preloader = document.getElementById("preloader");
        const counterElement = document.getElementById("upload-counter");
        const loadBar = document.getElementById("loadBar");
        const typingElement = document.getElementById("preloaderTyping");
        
        const welcomeText = "أهلاً بك في حزب حماة الوطن – أمانة الاتصالات وتكنولوجيا المعلومات";
        let textIndex = 0;
        let currentProgress = 0;

        function typeWriterEffect() {
            if (textIndex < welcomeText.length) {
                typingElement.innerHTML += welcomeText.charAt(textIndex);
                textIndex++;
                setTimeout(typeWriterEffect, 40);
            }
        }

        setTimeout(typeWriterEffect, 250);

        const progressInterval = setInterval(() => {
            currentProgress += Math.floor(Math.random() * 4) + 2; 
            
            if (currentProgress >= 100) {
                currentProgress = 100;
                clearInterval(progressInterval);
                
                setTimeout(() => {
                    preloader.style.opacity = "0";
                    preloader.style.visibility = "hidden";
                    document.body.style.overflowY = "auto"; 
                }, 600);
            }
            
            counterElement.textContent = currentProgress;
            loadBar.style.width = `${currentProgress}%`;
        }, 60);
    }

    /**
     * 2. محرك الجسيمات العائمة في الخلفية (Futuristic Particle Backdrop)
     * تم التعديل لحقن الـ CSS بأمان عبر وسم مستقل لتفادي خطأ SecurityError تماماً
     */
    function initParticleEngine() {
        const container = document.getElementById("heroParticles");
        if (!container) return;

        const particleCount = 45; 
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement("span");
            particle.className = "cyber-particle";
            
            const size = Math.random() * 5 + 2;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;
            
            const duration = Math.random() * 15 + 10;
            const delay = Math.random() * 5;
            
            particle.style.position = "absolute";
            particle.style.background = Math.random() > 0.3 ? "var(--gold-primary)" : "var(--cyan-accent)";
            particle.style.borderRadius = "50%";
            particle.style.opacity = Math.random() * 0.4 + 0.1;
            particle.style.boxShadow = `0 0 10px ${particle.style.background}`;
            particle.style.animation = `floatParticle ${duration}s linear infinite ${delay}s`;
            
            container.appendChild(particle);
        }

        // إنشاء وسم style وحقنه في رأس الصفحة بدلاً من تعديل ملف الـ CSS الخارجي برمجياً
        const styleTag = document.createElement("style");
        styleTag.innerHTML = `
            @keyframes floatParticle {
                0% { transform: translateY(0) translateX(0); opacity: 0; }
                50% { opacity: 0.5; }
                100% { transform: translateY(-100vh) translateX(${Math.random() * 40 - 20}px); opacity: 0; }
            }
        `;
        document.head.appendChild(styleTag);
    }

    /**
     * 3. محرك الكشف التدريجي للعناصر عند التمرير (Scroll Reveal Engine)
     * مضاف إليه معايير أمان لضمان إظهار الأقسام المخفية عند النقر في القائمة
     */
    function initScrollReveal() {
        const revealElements = document.querySelectorAll(".scroll-reveal");
        
        if ('IntersectionObserver' in window) {
            const revealOnScrollObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("revealed");
                        observer.unobserve(entry.target); 
                    }
                });
            }, {
                threshold: 0.05, // تظهر الأقسام بمجرد ملامستها للشاشة بنسبة ضئيلة جداً
                rootMargin: "0px 0px -50px 0px"
            });

            revealElements.forEach(el => revealOnScrollObserver.observe(el));
        } else {
            // حل احتياطي في حالة المتصفحات القديمة جداً
            revealElements.forEach(el => el.classList.add("revealed"));
        }

        // أمان إضافي: عند الضغط على أي رابط في القائمة العلوية يتم إظهار القسم المستهدف فوراً
        document.querySelectorAll(".nav-link, .nav-btn-sm").forEach(link => {
            link.addEventListener("click", () => {
                const targetId = link.getAttribute("href");
                if (targetId && targetId.startsWith("#")) {
                    const targetSection = document.querySelector(targetId);
                    if (targetSection) {
                        setTimeout(() => {
                            targetSection.classList.add("revealed");
                        }, 200);
                    }
                }
            });
        });
    }

    /**
     * 4. محرك العدادات الرقمية التفاعلية للإحصائيات (Animated Counters Engine)
     */
    function initCounterEngine() {
        const counters = document.querySelectorAll(".counter");
        
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const targetValue = parseInt(counter.getAttribute("data-target"));
                    let currentCount = 0;
                    const increment = Math.ceil(targetValue / 40); 
                    
                    const updateCounter = () => {
                        currentCount += increment;
                        if (currentCount >= targetValue) {
                            counter.textContent = targetValue; 
                        } else {
                            counter.textContent = currentCount;
                            requestAnimationFrame(updateCounter);
                        }
                    };
                    
                    requestAnimationFrame(updateCounter);
                    observer.unobserve(counter); 
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => counterObserver.observe(counter));
    }

    /**
     * 5. نظام الربط التلقائي وإضاءة التبويبات النشطة (Active Navigation Link Highlighter)
     */
    function initNavigationHighlighter() {
        const sections = document.querySelectorAll("section");
        const navLinks = document.querySelectorAll(".nav-link");

        window.addEventListener("scroll", () => {
            let currentActiveSectionId = "";
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 120; 
                if (window.scrollY >= sectionTop) {
                    currentActiveSectionId = section.getAttribute("id");
                }
            });

            navLinks.forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("href") === `#${currentActiveSectionId}`) {
                    link.classList.add("active");
                }
            });
        });
    }

});