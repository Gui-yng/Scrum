// Funcionalidade de navegação por abas
document.addEventListener('DOMContentLoaded', function() {
    // Selecionar todos os botões de aba e conteúdos
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    // Função para mudar de aba
    function switchTab(tabName) {
        // Remover classe 'active' de todos os botões e conteúdos
        tabButtons.forEach(button => {
            button.classList.remove('active');
        });
        
        tabContents.forEach(content => {
            content.classList.remove('active');
        });

        // Adicionar classe 'active' ao botão e conteúdo selecionados
        const activeButton = document.querySelector(`[data-tab="${tabName}"]`);
        const activeContent = document.getElementById(tabName);

        if (activeButton && activeContent) {
            activeButton.classList.add('active');
            activeContent.classList.add('active');
            
            // Scroll suave para o topo do conteúdo
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });

            // Salvar aba ativa no localStorage
            localStorage.setItem('activeTab', tabName);
        }
    }

    // Adicionar event listeners aos botões
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            switchTab(tabName);
        });
    });

    // Restaurar última aba ativa ao carregar a página
    const savedTab = localStorage.getItem('activeTab');
    if (savedTab) {
        switchTab(savedTab);
    }

    // Navegação por teclado
    document.addEventListener('keydown', function(e) {
        const activeButton = document.querySelector('.tab-button.active');
        const currentIndex = Array.from(tabButtons).indexOf(activeButton);

        // Seta direita - próxima aba
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            const nextIndex = (currentIndex + 1) % tabButtons.length;
            const nextTab = tabButtons[nextIndex].getAttribute('data-tab');
            switchTab(nextTab);
        }

        // Seta esquerda - aba anterior
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            const prevIndex = (currentIndex - 1 + tabButtons.length) % tabButtons.length;
            const prevTab = tabButtons[prevIndex].getAttribute('data-tab');
            switchTab(prevTab);
        }
    });

    // progresso de leitura
    function updateReadingProgress() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrolled = window.scrollY;
        const progress = (scrolled / documentHeight) * 100;

        // Criar barra de progresso
        let progressBar = document.getElementById('reading-progress');
        if (!progressBar) {
            progressBar = document.createElement('div');
            progressBar.id = 'reading-progress';
            progressBar.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 0%;
                height: 3px;
                background: linear-gradient(90deg, #2563eb, #3b82f6);
                z-index: 1000;
                transition: width 0.1s ease;
            `;
            document.body.appendChild(progressBar);
        }

        progressBar.style.width = progress + '%';
    }

    window.addEventListener('scroll', updateReadingProgress);

    //botão "Voltar ao topo"
    const backToTopButton = document.createElement('button');
    backToTopButton.innerHTML = '↑';
    backToTopButton.id = 'back-to-top';
    backToTopButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background-color: #2563eb;
        color: white;
        border: none;
        font-size: 24px;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        transition: all 0.3s ease;
        z-index: 999;
    `;
    document.body.appendChild(backToTopButton);

    // Mostrar/ocultar botão baseado no scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopButton.style.display = 'flex';
        } else {
            backToTopButton.style.display = 'none';
        }
    });

    // Funcionalidade do botão "Voltar ao topo"
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Hover effect no botão
    backToTopButton.addEventListener('mouseenter', function() {
        this.style.backgroundColor = '#1e40af';
        this.style.transform = 'scale(1.1)';
    });

    backToTopButton.addEventListener('mouseleave', function() {
        this.style.backgroundColor = '#2563eb';
        this.style.transform = 'scale(1)';
    });

    // Adicionar animação de entrada aos cards quando ficam visíveis
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observar elementos para animação
    const animatedElements = document.querySelectorAll('.pillar-card, .value-card, .role-section, .event-section, .artifact-section, .benefit-category, .metric-card, .case-study, .implementation-phase');
    animatedElements.forEach(element => {
        observer.observe(element);
    });

    // Adicionar funcionalidade de busca (opcional)
    function createSearchBox() {
        const searchContainer = document.createElement('div');
        searchContainer.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 1001;
        `;

        const searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.placeholder = 'Buscar no conteúdo...';
        searchInput.style.cssText = `
            padding: 10px 15px;
            border: 2px solid #e2e8f0;
            border-radius: 25px;
            font-size: 14px;
            width: 250px;
            outline: none;
            transition: all 0.3s ease;
        `;

        searchInput.addEventListener('focus', function() {
            this.style.borderColor = '#2563eb';
            this.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1)';
        });

        searchInput.addEventListener('blur', function() {
            this.style.borderColor = '#e2e8f0';
            this.style.boxShadow = 'none';
        });

        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const allTextElements = document.querySelectorAll('.tab-content p, .tab-content li, .tab-content h2, .tab-content h3, .tab-content h4');

            allTextElements.forEach(element => {
                const text = element.textContent.toLowerCase();
                if (searchTerm && text.includes(searchTerm)) {
                    element.style.backgroundColor = '#fef08a';
                    element.style.transition = 'background-color 0.3s ease';
                } else {
                    element.style.backgroundColor = 'transparent';
                }
            });
        });

        searchContainer.appendChild(searchInput);
        document.body.appendChild(searchContainer);
    }

    
     //createSearchBox();  ficou ruim :(

    // Adicionar contador de tempo de leitura estimado
    function calculateReadingTime() {
        const activeContent = document.querySelector('.tab-content.active');
        if (activeContent) {
            const text = activeContent.textContent;
            const wordsPerMinute = 200;
            const words = text.trim().split(/\s+/).length;
            const readingTime = Math.ceil(words / wordsPerMinute);
            
            // Adicionar indicador de tempo de leitura
            let readingTimeIndicator = document.getElementById('reading-time');
            if (!readingTimeIndicator) {
                readingTimeIndicator = document.createElement('div');
                readingTimeIndicator.id = 'reading-time';
                readingTimeIndicator.style.cssText = `
                    position: fixed;
                    bottom: 30px;
                    left: 30px;
                    background-color: rgba(37, 99, 235, 0.9);
                    color: white;
                    padding: 10px 20px;
                    border-radius: 25px;
                    font-size: 14px;
                    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
                    z-index: 999;
                `;
                document.body.appendChild(readingTimeIndicator);
            }
            
            readingTimeIndicator.textContent = `⏱️ Tempo de leitura: ${readingTime} min`;
        }
    }

    // Atualizar tempo de leitura quando mudar de aba
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            setTimeout(calculateReadingTime, 100);
        });
    });

    // Calcular tempo de leitura inicial
    calculateReadingTime();

    // Log de inicialização
    console.log('🎯 Site de Metodologia Scrum carregado com sucesso!');
    console.log('📚 Use as setas do teclado (← →) para navegar entre as abas');
    console.log('💡 Sua última aba visitada é salva automaticamente');
});
