// ============================================
// APLICAÇÃO PRINCIPAL DO PORTFÓLIO
// ============================================

class PortfolioApp {
    constructor() {
        this.currentTheme = 'light';
        this.isMenuOpen = false;
        
        this.init();
    }
    
    init() {
        // Inicializar quando DOM estiver pronto
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }
    
    setup() {
        console.log('🚀 PortfolioApp inicializando...');
        
        // Configurar ano atual no rodapé
        this.setCurrentYear();
        
        // Configurar eventos
        this.setupEventListeners();
        
        // Configurar navegação suave
        this.setupSmoothNavigation();
        
        // Carregar dados (projetos, habilidades)
        this.loadProjects();
        this.loadSkills();
        
        // Inicializar animações
        this.initAnimations();
        
        // Inicializar efeito de digitação
        this.initTypingEffect();
        
        // Verificar tema salvo
        this.checkSavedTheme();
        
        console.log('✅ PortfolioApp inicializado com sucesso!');
    }
    
    // ============================================
    // CONFIGURAÇÕES INICIAIS
    // ============================================
    
    setCurrentYear() {
        const yearElement = document.getElementById('current-year');
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    }
    
    checkSavedTheme() {
        const savedTheme = localStorage.getItem('portfolio-theme');
        if (savedTheme === 'dark') {
            this.toggleTheme();
        }
    }
    
    // ============================================
    // CARREGAMENTO DE DADOS
    // ============================================
    
    loadProjects() {
        const projects = [
            {
                id: 1,
                title: "Portfólio Particle",
                description: "Meu portfólio interativo com partículas e design responsivo.",
                icon: "fas fa-code",
                technologies: ["HTML5", "CSS3", "JavaScript", "Canvas API"],
                github: "https://github.com/cirilo442/particle-portfolio",
                demo: "#"
            },
            {
                id: 2,
                title: "Sistema de Gerenciamento",
                description: "Aplicação web para gerenciamento de tarefas e projetos.",
                icon: "fas fa-tasks",
                technologies: ["React", "Node.js", "MongoDB", "Express"],
                github: "https://github.com/cirilo442",
                demo: "#"
            },
            {
                id: 3,
                title: "API RESTful",
                description: "API completa com autenticação JWT e documentação Swagger.",
                icon: "fas fa-server",
                technologies: ["Node.js", "Express", "JWT", "MongoDB"],
                github: "https://github.com/cirilo442",
                demo: "#"
            },
            {
                id: 4,
                title: "Dashboard Analytics",
                description: "Dashboard interativo para visualização de dados em tempo real.",
                icon: "fas fa-chart-line",
                technologies: ["Vue.js", "D3.js", "Chart.js", "REST API"],
                github: "https://github.com/cirilo442",
                demo: "#"
            },
            {
                id: 5,
                title: "E-commerce React",
                description: "Plataforma de e-commerce com carrinho e checkout.",
                icon: "fas fa-shopping-cart",
                technologies: ["React", "Redux", "Stripe API", "Firebase"],
                github: "https://github.com/cirilo442",
                demo: "#"
            },
            {
                id: 6,
                title: "App de Chat em Tempo Real",
                description: "Aplicativo de chat com WebSockets e múltiplas salas.",
                icon: "fas fa-comments",
                technologies: ["Socket.io", "React", "Node.js", "Redis"],
                github: "https://github.com/cirilo442",
                demo: "#"
            }
        ];
        
        const projectsGrid = document.querySelector('.projects-grid');
        if (!projectsGrid) return;
        
        projectsGrid.innerHTML = '';
        
        projects.forEach(project => {
            const projectElement = this.createProjectElement(project);
            projectsGrid.appendChild(projectElement);
        });
        
        // Animar projetos
        this.animateElements('.project-card');
    }
    
    createProjectElement(project) {
        const div = document.createElement('div');
        div.className = 'project-card fade-in-up';
        div.style.animationDelay = `${project.id * 0.1}s`;
        
        // Links simplificados
        const githubLink = project.github;
        const demoLink = project.demo;
        const hasDemo = demoLink !== "#";
        
        div.innerHTML = `
            <div class="project-header">
                <i class="${project.icon} project-icon"></i>
                <h3 class="project-title">${project.title}</h3>
            </div>
            <p class="project-description">${project.description}</p>
            <div class="project-tech">
                ${project.technologies.map(tech => 
                    `<span class="tech-tag">${tech}</span>`
                ).join('')}
            </div>
            <div class="project-links">
                <a href="${githubLink}" class="project-link" target="_blank">
                    <i class="fab fa-github"></i> Código
                </a>
                <a href="${demoLink}" class="project-link" target="_blank" 
                   ${!hasDemo ? 'style="opacity: 0.7; pointer-events: none;"' : ''}>
                    <i class="fas fa-external-link-alt"></i> ${hasDemo ? 'Demo' : 'Em Breve'}
                </a>
            </div>
        `;
        
        // Adicionar evento de clique para efeito de partículas
        div.addEventListener('click', (e) => {
            if (!e.target.closest('.project-link')) {
                this.createParticleEffect(div);
            }
        });
        
        return div;
    }
    
    loadSkills() {
        const skills = {
            frontend: [
                { name: "HTML5", level: 95, icon: "fab fa-html5" },
                { name: "CSS3", level: 90, icon: "fab fa-css3-alt" },
                { name: "JavaScript", level: 88, icon: "fab fa-js" },
                { name: "React", level: 85, icon: "fab fa-react" },
                { name: "Vue.js", level: 75, icon: "fab fa-vuejs" }
            ],
            backend: [
                { name: "Node.js", level: 85, icon: "fab fa-node-js" },
                { name: "Python", level: 80, icon: "fab fa-python" },
                { name: "MongoDB", level: 75, icon: "fas fa-database" },
                { name: "PostgreSQL", level: 70, icon: "fas fa-database" },
                { name: "Express", level: 85, icon: "fas fa-server" }
            ],
            tools: [
                { name: "Git", level: 90, icon: "fab fa-git-alt" },
                { name: "Webpack", level: 75, icon: "fas fa-cube" },
                { name: "Docker", level: 70, icon: "fab fa-docker" },
                { name: "Figma", level: 65, icon: "fab fa-figma" },
                { name: "VS Code", level: 95, icon: "fas fa-code" }
            ]
        };
        
        const skillsContainer = document.querySelector('.skills-container');
        if (!skillsContainer) return;
        
        skillsContainer.innerHTML = '';
        
        Object.entries(skills).forEach(([category, skillList], categoryIndex) => {
            const categoryElement = this.createSkillCategory(category, skillList, categoryIndex);
            skillsContainer.appendChild(categoryElement);
        });
        
        // Animar barras de progresso após um delay
        setTimeout(() => {
            this.animateSkillBars();
        }, 500);
    }
    
    createSkillCategory(category, skills, delayIndex) {
        const div = document.createElement('div');
        div.className = 'skill-category fade-in-up';
        div.style.animationDelay = `${delayIndex * 0.2}s`;
        
        // Formatar nome da categoria
        const categoryName = category.charAt(0).toUpperCase() + category.slice(1);
        const categoryIcon = this.getCategoryIcon(category);
        
        div.innerHTML = `
            <h3 class="skill-category-title">
                <i class="${categoryIcon}"></i> ${categoryName}
            </h3>
            <div class="skills-list">
                ${skills.map(skill => `
                    <div class="skill-item">
                        <div class="skill-name">
                            <i class="${skill.icon}"></i>
                            <span>${skill.name}</span>
                        </div>
                        <div class="skill-level">
                            <div class="skill-progress" data-level="${skill.level}"></div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        
        return div;
    }
    
    getCategoryIcon(category) {
        const icons = {
            frontend: 'fas fa-code',
            backend: 'fas fa-server',
            tools: 'fas fa-tools'
        };
        return icons[category] || 'fas fa-star';
    }
    
    // ============================================
    // ANIMAÇÕES
    // ============================================
    
    initAnimations() {
        // Animar números da seção hero
        this.animateNumbers();
        
        // Configurar observer para animações de scroll
        this.setupScrollAnimations();
        
        // Botão voltar ao topo
        this.setupBackToTop();
    }
    
    animateNumbers() {
        const numberElements = document.querySelectorAll('.stat-number');
        
        numberElements.forEach(element => {
            const target = parseInt(element.getAttribute('data-count'));
            const duration = 2000; // 2 segundos
            const step = target / (duration / 16); // 60fps
            
            let current = 0;
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                element.textContent = Math.floor(current);
            }, 16);
        });
    }
    
    animateSkillBars() {
        const progressBars = document.querySelectorAll('.skill-progress');
        
        progressBars.forEach(bar => {
            const level = bar.getAttribute('data-level');
            bar.style.width = '0%';
            
            // Delay para animação sequencial
            setTimeout(() => {
                bar.style.width = `${level}%`;
            }, 100);
        });
    }
    
    animateElements(selector) {
        const elements = document.querySelectorAll(selector);
        
        elements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }
    
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                }
            });
        }, observerOptions);
        
        // Observar todas as seções
        document.querySelectorAll('section').forEach(section => {
            observer.observe(section);
        });
    }
    
    // ============================================
    // EFEITO DE DIGITAÇÃO
    // ============================================
    
    initTypingEffect() {
        const textElement = document.getElementById('typing-element');
        if (!textElement) return;
        
        const texts = [
            "Desenvolvedor Full Stack",
            "Criador de Soluções",
            "Amante de Tecnologia",
            "Resolvedor de Problemas"
        ];
        
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;
        
        const type = () => {
            const currentText = texts[textIndex];
            
            if (isDeleting) {
                // Apagando texto
                textElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                // Escrevendo texto
                textElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }
            
            // Verificar se terminou de escrever
            if (!isDeleting && charIndex === currentText.length) {
                isDeleting = true;
                typingSpeed = 1500; // Pausa no final
            }
            // Verificar se terminou de apagar
            else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                typingSpeed = 500; // Pausa antes de começar novo texto
            }
            
            setTimeout(type, typingSpeed);
        };
        
        // Iniciar efeito
        setTimeout(type, 1000);
    }
    
    // ============================================
    // EVENTOS E INTERAÇÕES
    // ============================================
    
    setupEventListeners() {
        // Toggle do tema
        const themeToggle = document.querySelector('.theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }
        
        // Menu mobile
        const menuToggle = document.querySelector('.menu-toggle');
        if (menuToggle) {
            menuToggle.addEventListener('click', () => this.toggleMenu());
        }
        
        // Deteção de hover no título
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            heroTitle.addEventListener('mouseenter', () => this.createTextFormation());
            heroTitle.addEventListener('mouseleave', () => this.stopTextFormation());
        }
        
        // Fechar menu ao clicar em link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                if (this.isMenuOpen) {
                    this.toggleMenu();
                }
            });
        });
        
        // Formulário de contato
        const contactForm = document.querySelector('.contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => this.handleContactSubmit(e));
        }
        
        // Efeitos de hover nos projetos
        document.addEventListener('mouseover', (e) => {
            if (e.target.closest('.project-card')) {
                this.createParticleEffect(e.target.closest('.project-card'));
            }
        });
    }
    
    setupSmoothNavigation() {
        // Navegação suave para âncoras
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                
                if (href === '#') return;
                
                e.preventDefault();
                const targetElement = document.querySelector(href);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Atualizar link ativo
                    this.updateActiveLink(href);
                }
            });
        });
        
        // Atualizar link ativo ao scroll
        window.addEventListener('scroll', () => {
            this.updateActiveLinkOnScroll();
        });
    }
    
    updateActiveLink(href) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        const activeLink = document.querySelector(`.nav-link[href="${href}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }
    
    updateActiveLinkOnScroll() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && 
                scrollPosition < sectionTop + sectionHeight) {
                this.updateActiveLink(`#${sectionId}`);
            }
        });
    }
    
    setupBackToTop() {
        const backToTopBtn = document.querySelector('.back-to-top');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });
        
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // ============================================
    // FUNÇÕES PRINCIPAIS
    // ============================================
    
    toggleTheme() {
        const body = document.body;
        const themeIcon = document.getElementById('theme-icon');
        
        if (this.currentTheme === 'light') {
            // Mudar para tema escuro
            body.classList.add('dark-theme');
            themeIcon.className = 'fas fa-sun';
            this.currentTheme = 'dark';
            localStorage.setItem('portfolio-theme', 'dark');
        } else {
            // Mudar para tema claro
            body.classList.remove('dark-theme');
            themeIcon.className = 'fas fa-moon';
            this.currentTheme = 'light';
            localStorage.setItem('portfolio-theme', 'light');
        }
        
        // Atualizar partículas com novo tema
        if (window.particleSystem) {
            window.particleSystem.setTheme(this.currentTheme === 'dark');
        }
        
        // Efeito visual
        this.createParticleEffect(document.body, 50);
    }
    
    toggleMenu() {
        const navLinks = document.querySelector('.nav-links');
        const menuIcon = document.querySelector('.menu-toggle i');
        
        this.isMenuOpen = !this.isMenuOpen;
        
        if (this.isMenuOpen) {
            navLinks.classList.add('active');
            menuIcon.className = 'fas fa-times';
            document.body.style.overflow = 'hidden';
        } else {
            navLinks.classList.remove('active');
            menuIcon.className = 'fas fa-bars';
            document.body.style.overflow = '';
        }
    }
    
    // ============================================
    // FORMULÁRIO DE CONTACTO
    // ============================================
    
handleContactSubmit(e) {
    e.preventDefault();
    
    console.log('📧 Formulário de contacto submetido!');
    console.clear(); // Limpa a consola para ver melhor
    
    // 1. OBTER FORMULÁRIO
    const form = e.target;
    
    if (!form || form.tagName !== 'FORM') {
        console.error('❌ ERRO: Elemento clicado não é um formulário:', e.target);
        alert('Erro: Elemento inválido.');
        return;
    }
    
    console.log('✅ Formulário encontrado:', form);
    
    // 2. OBTER BOTÃO
    const button = form.querySelector('button[type="submit"]');
    if (!button) {
        console.error('❌ Botão de submit não encontrado!');
        alert('Erro: Botão não encontrado.');
        return;
    }
    
    const originalText = button.innerHTML;
    console.log('✅ Botão encontrado:', button);
    
    // 3. DIAGNÓSTICO DOS INPUTS (VERSÃO ROBUSTA)
    console.log('🔍 === DIAGNÓSTICO DOS INPUTS ===');
    
    // Método 1: Por ID (PREFERIDO)
    let nameInput = document.getElementById('contact-name');
    let emailInput = document.getElementById('contact-email');
    let messageInput = document.getElementById('contact-message');
    
    console.log('📌 Busca por ID:');
    console.log('   - #contact-name:', nameInput);
    console.log('   - #contact-email:', emailInput);
    console.log('   - #contact-message:', messageInput);
    
    // Método 2: Se não encontrar por ID, buscar dentro do formulário
    if (!nameInput || !emailInput || !messageInput) {
        console.log('⚠️  Algum input não encontrado por ID, buscando dentro do formulário...');
        
        // Buscar qualquer input de texto no formulário
        const allInputs = form.querySelectorAll('input, textarea');
        console.log('📌 Todos os inputs no formulário:', allInputs);
        
        // Tentar identificar por tipo ou placeholder
        if (!nameInput) {
            nameInput = form.querySelector('input[type="text"], input:not([type]), input[placeholder*="nome"], input[placeholder*="Nome"]');
            console.log('🔍 Nome encontrado por seletor:', nameInput);
        }
        
        if (!emailInput) {
            emailInput = form.querySelector('input[type="email"], input[placeholder*="email"], input[placeholder*="Email"]');
            console.log('🔍 Email encontrado por seletor:', emailInput);
        }
        
        if (!messageInput) {
            messageInput = form.querySelector('textarea, textarea[placeholder*="mensagem"], textarea[placeholder*="Mensagem"]');
            console.log('🔍 Mensagem encontrada por seletor:', messageInput);
        }
    }
    
    // Método 3: Se ainda não encontrou, usar os primeiros inputs
    if (!nameInput || !emailInput || !messageInput) {
        console.log('⚠️  Usando método alternativo...');
        const inputs = form.querySelectorAll('input');
        const textareas = form.querySelectorAll('textarea');
        
        if (inputs.length >= 2) {
            nameInput = inputs[0];
            emailInput = inputs[1];
        }
        if (textareas.length >= 1) {
            messageInput = textareas[0];
        }
    }
    
    // 4. VERIFICAÇÃO FINAL DOS INPUTS
    console.log('✅ Inputs finais encontrados:', {
        nome: nameInput ? `[${nameInput.tagName}] ${nameInput.id || nameInput.placeholder || 'sem ID'}` : 'NÃO ENCONTRADO',
        email: emailInput ? `[${emailInput.tagName}] ${emailInput.id || emailInput.placeholder || 'sem ID'}` : 'NÃO ENCONTRADO',
        mensagem: messageInput ? `[${messageInput.tagName}] ${messageInput.id || messageInput.placeholder || 'sem ID'}` : 'NÃO ENCONTRADO'
    });
    
    if (!nameInput || !emailInput || !messageInput) {
        console.error('❌ CRÍTICO: Não foi possível encontrar todos os inputs!');
        console.error('HTML do formulário:', form.outerHTML);
        
        // Mostrar todos os elementos possíveis
        console.log('📋 Todos os elementos com ID "contact-":');
        console.log('   contact-name:', document.getElementById('contact-name'));
        console.log('   contact-email:', document.getElementById('contact-email'));
        console.log('   contact-message:', document.getElementById('contact-message'));
        
        alert('❌ ERRO CRÍTICO: Campos do formulário não configurados.\n\nPor favor:\n1. Verifica o HTML do formulário\n2. Recarrega a página (F5)\n3. Contacta o suporte se persistir');
        return;
    }
    
    // 5. OBTER VALORES
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    
    console.log('📝 Valores obtidos:', { 
        nome: name || '(vazio)', 
        email: email || '(vazio)', 
        mensagem: message || '(vazio)' 
    });
    
    // 6. VALIDAÇÃO
    if (!name) {
        this.showFormMessage('❌ Por favor, insira seu nome.', 'error');
        nameInput.focus();
        nameInput.style.borderColor = '#ef4444';
        setTimeout(() => nameInput.style.borderColor = '', 2000);
        return;
    }
    
    if (!email) {
        this.showFormMessage('❌ Por favor, insira seu email.', 'error');
        emailInput.focus();
        emailInput.style.borderColor = '#ef4444';
        setTimeout(() => emailInput.style.borderColor = '', 2000);
        return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        this.showFormMessage('❌ Por favor, insira um email válido (exemplo@email.com).', 'error');
        emailInput.focus();
        emailInput.style.borderColor = '#ef4444';
        setTimeout(() => emailInput.style.borderColor = '', 2000);
        return;
    }
    
    if (!message) {
        this.showFormMessage('❌ Por favor, insira sua mensagem.', 'error');
        messageInput.focus();
        messageInput.style.borderColor = '#ef4444';
        setTimeout(() => messageInput.style.borderColor = '', 2000);
        return;
    }
    
    // 7. MOSTRAR LOADING
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    button.disabled = true;
    console.log('🔄 Mostrando estado de loading...');
    
    // 8. VERIFICAR EMAILJS
    if (typeof emailjs === 'undefined') {
        console.error('❌ EmailJS não está carregado!');
        this.showFormMessage('❌ Serviço de email temporariamente indisponível. Usando alternativa...', 'warning');
        
        setTimeout(() => {
            this.sendEmailFallback(name, email, message);
            button.innerHTML = originalText;
            button.disabled = false;
        }, 1500);
        return;
    }
    
    console.log('✅ EmailJS disponível, preparando envio...');
    
    try {
        // 9. INICIALIZAR EMAILJS
        emailjs.init('JD07wk2P9PUl8I0Tj');
        
        // 10. PREPARAR DADOS
        const templateParams = {
            from_name: name,
            from_email: email,
            message: message,
            to_email: 'cirilobaltazar123@gmail.com',
            reply_to: email,
            date: new Date().toLocaleString('pt-PT'),
            subject: `Nova mensagem de ${name}`
        };
        
        console.log('📤 Dados preparados para envio:', templateParams);
        
        // 11. ENVIAR EMAIL
        emailjs.send(
            'service_pcjssfe',
            'template_lmp5w49',
            templateParams
        )
        .then((response) => {
            console.log('✅ EMAIL ENVIADO COM SUCESSO!', response);
            console.log('Status:', response.status);
            console.log('Texto:', response.text);
            
            // SUCESSO
            button.innerHTML = '<i class="fas fa-check"></i> Enviado!';
            button.style.background = 'var(--success)';
            button.style.color = 'white';
            
            // Efeito visual
            this.createParticleEffect(form, 50);
            
            // Mensagem de sucesso
            this.showFormMessage(
                `✅ <strong>Mensagem enviada com sucesso!</strong><br>
                <small>Recebi a sua mensagem de <strong>${name}</strong> e responderei para <strong>${email}</strong> em breve.</small>`,
                'success'
            );
            
            // Limpar formulário
            form.reset();
            console.log('🧹 Formulário limpo');
            
            // Restaurar botão após 4 segundos
            setTimeout(() => {
                button.innerHTML = originalText;
                button.disabled = false;
                button.style.background = '';
                button.style.color = '';
                console.log('🔄 Botão restaurado');
            }, 4000);
            
        })
        .catch((error) => {
            console.error('❌ ERRO AO ENVIAR EMAIL:', error);
            console.error('Código do erro:', error.status);
            console.error('Mensagem:', error.text);
            
            let errorMsg = 'Erro ao enviar mensagem. ';
            let errorType = 'error';
            
            if (error.status === 0) {
                errorMsg += 'Sem conexão à internet.';
                errorType = 'warning';
            } else if (error.status === 400) {
                errorMsg += 'Configuração do email inválida.';
            } else if (error.status === 429) {
                errorMsg += 'Muitas tentativas. Tente em 5 minutos.';
                errorType = 'warning';
            } else {
                errorMsg += 'Serviço temporariamente indisponível.';
                errorType = 'warning';
            }
            
            button.innerHTML = '<i class="fas fa-times"></i> Erro';
            button.style.background = 'var(--danger)';
            button.style.color = 'white';
            
            this.showFormMessage(`❌ ${errorMsg}`, errorType);
            
            // Oferecer alternativa
            setTimeout(() => {
                this.sendEmailFallback(name, email, message);
            }, 2000);
            
            // Restaurar botão após 3 segundos
            setTimeout(() => {
                button.innerHTML = originalText;
                button.disabled = false;
                button.style.background = '';
                button.style.color = '';
            }, 3000);
        });
        
    } catch (error) {
        console.error('❌ ERRO NA EXECUÇÃO:', error);
        this.showFormMessage('❌ Erro inesperado. Por favor, tente novamente.', 'error');
        button.innerHTML = originalText;
        button.disabled = false;
    }
}
    
    // ============================================
    // MÉTODOS AUXILIARES DO FORMULÁRIO
    // ============================================
    
    showFormMessage(text, type = 'info') {
        // Remover mensagens anteriores
        const oldMessages = document.querySelectorAll('.form-message');
        oldMessages.forEach(msg => msg.remove());
        
        // Criar nova mensagem
        const messageDiv = document.createElement('div');
        messageDiv.className = `form-message ${type}`;
        messageDiv.innerHTML = text;
        
        // Estilos
        messageDiv.style.cssText = `
            margin-top: 1rem;
            padding: 1rem;
            border-radius: 0.5rem;
            animation: fadeInUp 0.3s ease;
            background: ${type === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)'};
            border: 1px solid ${type === 'success' ? 'var(--success)' : 'var(--danger)'};
            color: ${type === 'success' ? 'var(--success)' : 'var(--danger)'};
        `;
        
        // Inserir após o botão do formulário
        const form = document.getElementById('contact-form');
        if (!form) {
            console.warn('Formulário não encontrado para mostrar mensagem');
            // Criar alerta como fallback
            alert(text.replace(/<[^>]*>/g, '')); // Remove HTML tags
            return;
        }
        
        const button = form.querySelector('button[type="submit"]');
        if (!button) return;
        
        form.insertBefore(messageDiv, button.nextSibling);
        
        // Remover após 5 segundos (exceto sucesso)
        if (type !== 'success') {
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.remove();
                }
            }, 5000);
        }
    }
    
sendEmailFallback(name, email, message) {
    console.log('📤 Usando fallback manual...');
    
    const subject = `Mensagem do Portfólio - ${name}`;
    const body = `Nome: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMensagem:%0D%0A${message}`;
    
    const mailtoLink = `mailto:cirilobaltazar123@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Criar mensagem de fallback
    const fallbackMsg = `
⚠️  <strong>Envio automático falhou</strong><br>
<small>Clique no botão abaixo para abrir seu cliente de email com a mensagem já preenchida.</small>
    `;
    
    this.showFormMessage(fallbackMsg, 'warning');
    
    // Adicionar botão manual
    setTimeout(() => {
        const form = document.getElementById('contact-form');
        if (!form) return;
        
        const manualBtn = document.createElement('a');
        manualBtn.href = mailtoLink;
        manualBtn.target = '_blank';
        manualBtn.className = 'btn btn-primary';
        manualBtn.style.marginTop = '10px';
        manualBtn.innerHTML = '<i class="fas fa-envelope"></i> Abrir Email Manual';
        manualBtn.onclick = () => {
            window.open(mailtoLink, '_blank');
        };
        
        const messageDiv = form.querySelector('.form-message');
        if (messageDiv) {
            messageDiv.appendChild(document.createElement('br'));
            messageDiv.appendChild(manualBtn);
        }
    }, 500);
    
    return true;
}
    
    // ============================================
    // EFEITOS DE PARTÍCULAS
    // ============================================
    
    createParticleEffect(element, count = 20) {
        if (!window.particleSystem) return;
        
        const rect = element.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        
        window.particleSystem.createExplosion(x, y, count);
    }
    
    // ============================================
    // FORMAÇÃO DE TEXTO COM PARTÍCULAS
    // ============================================
    
    createTextFormation() {
        if (!window.particleSystem) return;
        
        // Criar pontos para as letras "CERILO BALTAZAR"
        const textPoints = this.generateTextPoints();
        
        // Enviar pontos para o sistema de partículas
        if (window.particleSystem.formText) {
            window.particleSystem.formText(textPoints);
        }
        
        // Efeito visual de confirmação
        this.log('✨ Formando texto com partículas...', 'success');
    }
    
    stopTextFormation() {
        if (!window.particleSystem) return;
        
        // Parar formação de texto
        if (window.particleSystem.stopTextFormation) {
            window.particleSystem.stopTextFormation();
        }
        
        this.log('Texto desfeito', 'info');
    }
    
    generateTextPoints() {
        // Pontos para formar "CERILO BALTAZAR"
        // Cada array é uma letra: [x, y] (coordenadas normalizadas 0-1)
        const letters = {
            'C': [[0.1,0.2],[0.1,0.4],[0.1,0.6],[0.1,0.8],[0.2,0.2],[0.2,0.8],[0.3,0.2],[0.3,0.8]],
            'E': [[0.5,0.2],[0.5,0.4],[0.5,0.6],[0.5,0.8],[0.5,0.5],[0.7,0.2],[0.7,0.5],[0.7,0.8]],
            'R': [[0.9,0.2],[0.9,0.8],[1.0,0.2],[1.0,0.5],[1.1,0.3],[1.1,0.7],[1.2,0.8]],
            'I': [[1.4,0.2],[1.4,0.8],[1.5,0.2],[1.5,0.8],[1.6,0.2],[1.6,0.8]],
            'L': [[1.8,0.2],[1.8,0.8],[2.0,0.8],[2.1,0.8]],
            'O': [[2.3,0.3],[2.3,0.7],[2.5,0.2],[2.5,0.8],[2.7,0.3],[2.7,0.7],[2.4,0.2],[2.6,0.8]],
            
            'B': [[3.2,0.2],[3.2,0.8],[3.3,0.2],[3.3,0.5],[3.3,0.8],[3.4,0.3],[3.4,0.7],[3.5,0.4],[3.5,0.6]],
            'A': [[3.8,0.8],[3.9,0.2],[4.0,0.5],[4.1,0.2],[4.1,0.8],[4.0,0.5]],
            'L': [[4.3,0.2],[4.3,0.8],[4.5,0.8],[4.6,0.8]],
            'T': [[4.8,0.2],[5.0,0.2],[5.0,0.8],[5.2,0.2]],
            'A': [[5.4,0.8],[5.5,0.2],[5.6,0.5],[5.7,0.2],[5.7,0.8],[5.6,0.5]],
            'Z': [[5.9,0.2],[6.1,0.2],[5.9,0.8],[6.1,0.8],[5.9,0.5],[6.1,0.5]],
            'A': [[6.3,0.8],[6.4,0.2],[6.5,0.5],[6.6,0.2],[6.6,0.8],[6.5,0.5]],
            'R': [[6.8,0.2],[6.8,0.8],[6.9,0.2],[6.9,0.5],[7.0,0.3],[7.0,0.7],[7.1,0.8]]
        };
        
        // Converter para coordenadas reais
        const points = [];
        const canvas = document.getElementById('particle-canvas');
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const scale = Math.min(canvas.width, canvas.height) / 10;
        
        Object.values(letters).forEach(letterPoints => {
            letterPoints.forEach(([x, y]) => {
                points.push({
                    x: centerX + (x - 3.5) * scale, // Centralizar
                    y: centerY + (y - 0.5) * scale  // Centralizar
                });
            });
        });
        
        return points;
    }
    
    // ============================================
    // UTILITÁRIOS
    // ============================================
    
    log(message, type = 'info') {
        const styles = {
            info: 'color: #6366f1; font-weight: bold;',
            success: 'color: #10b981; font-weight: bold;',
            warning: 'color: #f59e0b; font-weight: bold;',
            error: 'color: #ef4444; font-weight: bold;'
        };
        
        console.log(`%c[PortfolioApp] ${message}`, styles[type]);
    }
}

// ============================================
// INICIALIZAÇÃO DA APLICAÇÃO
// ============================================

// Iniciar aplicação
let portfolioApp;

document.addEventListener('DOMContentLoaded', () => {
    portfolioApp = new PortfolioApp();
    
    // Exportar para uso global (se necessário)
    window.portfolioApp = portfolioApp;
    
    console.log('🎉 Aplicação de portfólio inicializada!');
    console.log('👉 Tente passar o mouse sobre as partículas!');
});

// Suporte a módulos (se necessário)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PortfolioApp;
}