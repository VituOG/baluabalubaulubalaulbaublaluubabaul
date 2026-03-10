document.addEventListener('DOMContentLoaded', () => {
    // =========================================
    // PERFORMANCE & RENDER LOOP (PARALLAX)
    // =========================================
    const progressBar = document.getElementById('scroll-progress');
    const heroSection = document.querySelector('.secao-apresentacao');
    const heroContent = document.querySelector('.conteudo-apresentacao');
    
    let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
    
    let heroTargetX = 0, heroTargetY = 0;
    let heroCurrentX = 0, heroCurrentY = 0;
    let isHoveringHero = false;

    if (window.matchMedia("(pointer: fine)").matches) {
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            if (isHoveringHero && heroContent) {
                heroTargetX = (window.innerWidth / 2 - e.pageX) / 40;
                heroTargetY = (window.innerHeight / 2 - e.pageY) / 40;
            }
        }, { passive: true });

        if (heroSection) {
            heroSection.addEventListener('mouseenter', () => isHoveringHero = true);
            heroSection.addEventListener('mouseleave', () => {
                isHoveringHero = false;
                heroTargetX = 0;
                heroTargetY = 0;
            });
        }

        // Loop de renderização unificado (60fps)
        const renderLoop = () => {
            // Interpolação do Parallax
            if (heroContent) {
                heroCurrentX += (heroTargetX - heroCurrentX) * 0.1;
                heroCurrentY += (heroTargetY - heroCurrentY) * 0.1;
                heroContent.style.transform = `translate3d(${heroCurrentX}px, ${heroCurrentY}px, 0)`;
            }

            requestAnimationFrame(renderLoop);
        };
        requestAnimationFrame(renderLoop);
    }

    // =========================================
    // TELA DE BOOT (JUDGMENT CUT ANIMATION)
    // =========================================
    const bootScreen = document.getElementById('boot-screen');
    const conteudoPrincipal = document.getElementById('conteudo-principal');
    const slashes = document.querySelectorAll('.slash');
    const flash = document.getElementById('boot-flash');
    const shatterBg = document.getElementById('shatter-bg');

    // Desabilitar scroll durante o boot
    document.body.style.overflow = 'hidden';

    // Sequência de animação (Timing Judgment Cut End - Vergil)
    const runBootSequence = () => {
        // 1. Antecipação e cortes lentos (mais rápidos agora)
        setTimeout(() => slashes[0].classList.add('animate-slash'), 400);
        setTimeout(() => slashes[1].classList.add('animate-slash'), 1000);
        setTimeout(() => slashes[2].classList.add('animate-slash'), 1500);
        setTimeout(() => slashes[3].classList.add('animate-slash'), 1900);
        
        // 2. A Fúria (Flurry de cortes rápidos - 20 cortes!)
        setTimeout(() => {
            slashes[4].classList.add('animate-slash');
            setTimeout(() => slashes[5].classList.add('animate-slash'), 40);
            setTimeout(() => slashes[6].classList.add('animate-slash'), 80);
            setTimeout(() => slashes[7].classList.add('animate-slash'), 120);
            setTimeout(() => slashes[8].classList.add('animate-slash'), 160);
            setTimeout(() => slashes[9].classList.add('animate-slash'), 200);
            setTimeout(() => slashes[10].classList.add('animate-slash'), 240);
            setTimeout(() => slashes[11].classList.add('animate-slash'), 280);
            setTimeout(() => slashes[12].classList.add('animate-slash'), 320);
            setTimeout(() => slashes[13].classList.add('animate-slash'), 360);
            setTimeout(() => slashes[14].classList.add('animate-slash'), 400);
            setTimeout(() => slashes[15].classList.add('animate-slash'), 440);
            setTimeout(() => slashes[16].classList.add('animate-slash'), 480);
            setTimeout(() => slashes[17].classList.add('animate-slash'), 520);
            setTimeout(() => slashes[18].classList.add('animate-slash'), 560);
            setTimeout(() => slashes[19].classList.add('animate-slash'), 600);
            setTimeout(() => slashes[20].classList.add('animate-slash'), 640);
            setTimeout(() => slashes[21].classList.add('animate-slash'), 680);
            setTimeout(() => slashes[22].classList.add('animate-slash'), 720);
            setTimeout(() => slashes[23].classList.add('animate-slash'), 760);
        }, 2300);

        // 3. A Pausa Dramática (Embainhar a espada... *click*)
        // 4. Flash e Explosão do Vidro
        setTimeout(() => {
            flash.classList.add('animate-flash');
            shatterBg.classList.add('animate-shatter');
            
            // Esconder os cortes durante o flash para parecer que quebraram junto com a tela
            slashes.forEach(s => s.style.opacity = '0');
            slashes.forEach(s => s.style.transition = 'opacity 0.2s');
            
            // Fade out do container principal do boot
            bootScreen.style.opacity = '0';
            bootScreen.style.transition = 'opacity 1.5s ease-in 0.3s';
        }, 3600);

        // 5. Revelar site suavemente
        setTimeout(() => {
            bootScreen.style.display = 'none';
            conteudoPrincipal.classList.remove('escondido');
            document.body.style.overflow = '';
            
            // Disparar observer para elementos que já estão na tela
            setTimeout(() => {
                window.dispatchEvent(new Event('scroll'));
            }, 100);
        }, 4800);
    };

    // Iniciar boot sequence
    runBootSequence();

    // =========================================
    // MENU MOBILE & NAVEGAÇÃO
    // =========================================
    const iconeMenu = document.querySelector('.menu-mobile-icone');
    const menuNavegacao = document.querySelector('.menu-navegacao');
    const linksMenu = document.querySelectorAll('.menu-navegacao a');

    iconeMenu.addEventListener('click', () => {
        iconeMenu.classList.toggle('ativo');
        menuNavegacao.classList.toggle('ativo');
        document.body.style.overflow = menuNavegacao.classList.contains('ativo') ? 'hidden' : '';
    });

    linksMenu.forEach(link => {
        link.addEventListener('click', () => {
            iconeMenu.classList.remove('ativo');
            menuNavegacao.classList.remove('ativo');
            document.body.style.overflow = '';
        });
    });

    // =========================================
    // SCROLL EVENTS (THROTTLED)
    // =========================================
    const secoes = document.querySelectorAll('section');
    const cabecalho = document.querySelector('.cabecalho');
    let isScrolling = false;

    window.addEventListener('scroll', () => {
        if (!isScrolling) {
            window.requestAnimationFrame(() => {
                const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
                const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
                
                // Progress Bar
                if (height > 0) {
                    progressBar.style.transform = `scaleX(${winScroll / height})`;
                }

                // Header Background
                if (winScroll > 50) {
                    cabecalho.classList.add('scrolled');
                } else {
                    cabecalho.classList.remove('scrolled');
                }

                // Menu Highlight
                let atual = '';
                secoes.forEach(secao => {
                    const topoSecao = secao.offsetTop;
                    const alturaSecao = secao.clientHeight;
                    if (winScroll >= (topoSecao - alturaSecao / 3)) {
                        atual = secao.getAttribute('id');
                    }
                });

                linksMenu.forEach(link => {
                    link.classList.remove('ativo');
                    if (atual && link.getAttribute('href').includes(atual)) {
                        link.classList.add('ativo');
                    }
                });

                isScrolling = false;
            });
            isScrolling = true;
        }
    }, { passive: true });

    // =========================================
    // INTERSECTION OBSERVER (FADE IN)
    // =========================================
    const observerOpcoes = { root: null, rootMargin: '0px', threshold: 0.15 };

    const observer = new IntersectionObserver((entradas, observer) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visivel');
                observer.unobserve(entrada.target);
            }
        });
    }, observerOpcoes);

    document.querySelectorAll('.arquivo-card').forEach((cartao, index) => {
        cartao.style.transitionDelay = `${index * 0.15}s`;
        observer.observe(cartao);
    });

    // =========================================
    // BENTO GRID (MOUSE TRACKING GLOW)
    // =========================================
    document.querySelectorAll('.bento-item').forEach(item => {
        item.addEventListener('mousemove', e => {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            item.style.setProperty('--mouse-x', `${x}px`);
            item.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // =========================================
    // FILTRO DE PROJETOS
    // =========================================
    const filterBtns = document.querySelectorAll('.filtro-btn');
    const projectCards = document.querySelectorAll('.arquivo-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Atualizar botões ativos
            filterBtns.forEach(b => b.classList.remove('ativo'));
            btn.classList.add('ativo');
            
            const filter = btn.getAttribute('data-filter');

            // Filtrar cards
            projectCards.forEach(card => {
                const tags = card.getAttribute('data-tags');
                
                if (filter === 'all' || (tags && tags.includes(filter))) {
                    card.classList.remove('escondido-filtro');
                    // Pequeno delay para a animação de entrada
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    // Esperar a transição terminar para esconder do layout
                    setTimeout(() => {
                        card.classList.add('escondido-filtro');
                    }, 400); // Tempo igual ao var(--transicao-suave)
                }
            });
        });
    });

    // =========================================
    // FORMULÁRIO DE CONTATO (TERMINAL)
    // =========================================
    const terminalSteps = ['nome', 'email', 'mensagem'];
    let currentTerminalStep = 0;
    const terminalBody = document.getElementById('terminal-body');

    const handleTerminalInput = (e) => {
        if (e.key === 'Enter') {
            const input = e.target;
            if (!input.value.trim()) return; // Não avança se estiver vazio
            
            input.disabled = true; // Trava o input atual
            currentTerminalStep++;
            
            if (currentTerminalStep < terminalSteps.length) {
                // Mostrar próximo passo
                const nextStepId = `step-${terminalSteps[currentTerminalStep]}`;
                const nextStepEl = document.getElementById(nextStepId);
                nextStepEl.classList.remove('escondida');
                nextStepEl.querySelector('input').focus();
                
                // Auto-scroll para o final do terminal
                terminalBody.scrollTop = terminalBody.scrollHeight;
            } else {
                // Simular envio de dados
                const loadingStep = document.getElementById('step-loading');
                loadingStep.classList.remove('escondida');
                terminalBody.scrollTop = terminalBody.scrollHeight;
                
                setTimeout(() => {
                    loadingStep.classList.add('escondida');
                    document.getElementById('step-sucesso').classList.remove('escondida');
                    terminalBody.scrollTop = terminalBody.scrollHeight;
                }, 2000);
            }
        }
    };

    terminalSteps.forEach(step => {
        const inputEl = document.getElementById(`input-${step}`);
        if(inputEl) {
            inputEl.addEventListener('keydown', handleTerminalInput);
        }
    });
    
    // Focar no input ativo ao clicar em qualquer lugar do terminal
    if(terminalBody) {
        terminalBody.addEventListener('click', () => {
            if (currentTerminalStep < terminalSteps.length) {
                document.getElementById(`input-${terminalSteps[currentTerminalStep]}`).focus();
            }
        });
    }

    // =========================================
    // SISTEMA DE MODAL (ESTILO OS/TERMINAL)
    // =========================================
    const dadosHabilidades = {
        arquitetura: {
            caminho: "~/system/docs/sys.arch.md",
            titulo: "Arquitetura Front-end",
            artigo: "<p>Desenho de soluções escaláveis utilizando padrões modernos como Micro-frontends, Module Federation e Monorepos (Turborepo/Nx).</p><p>Foco na separação de responsabilidades (Clean Architecture no Front-end), garantindo que a camada de UI seja agnóstica à lógica de negócios, facilitando testes unitários e e2e.</p>",
            links: [
                { texto: "Repositório Base Architecture ↗", url: "https://github.com" },
                { texto: "Artigo: State Management ↗", url: "#" }
            ],
            propostas: [
                "Migração de monolitos legados para arquiteturas modulares.",
                "Implementação de Design Systems agnósticos de framework."
            ]
        },
        javascript: {
            caminho: "~/system/docs/core.js.md",
            titulo: "JavaScript Avançado",
            artigo: "<p>Domínio profundo do ecossistema JavaScript/TypeScript. Experiência com manipulação de DOM de alta performance, Web Workers para offloading de processamento pesado e Service Workers para experiências offline-first.</p><p>Capacidade de escrever código limpo, tipado e livre de side-effects indesejados.</p>",
            links: [
                { texto: "Algoritmos e Estruturas ↗", url: "https://github.com" },
                { texto: "Projeto: Vanilla SPA ↗", url: "#" }
            ],
            propostas: [
                "Desenvolvimento de SDKs e bibliotecas open-source.",
                "Aplicações Real-time com WebSockets e WebRTC."
            ]
        },
        uiux: {
            caminho: "~/system/docs/ui.render.md",
            titulo: "UI/UX & Animações",
            artigo: "<p>Tradução de designs complexos (Figma) para código pixel-perfect. Especialista em CSS moderno (Grid, Subgrid, Container Queries) e animações fluidas a 60fps usando CSS Transitions ou bibliotecas como Framer Motion e GSAP.</p><p>Compromisso inegociável com Acessibilidade (WCAG 2.1 AA), garantindo navegação por teclado e suporte a leitores de tela.</p>",
            links: [
                { texto: "Protótipos Interativos ↗", url: "#" },
                { texto: "Guia de Acessibilidade ↗", url: "#" }
            ],
            propostas: [
                "Landing Pages imersivas com WebGL/Three.js.",
                "Dashboards SaaS com micro-interações premium."
            ]
        },
        performance: {
            caminho: "~/system/docs/opt.perf.md",
            titulo: "Otimização & Web Vitals",
            artigo: "<p>Auditoria e resolução de gargalos de performance. Otimização implacável das métricas do Core Web Vitals (LCP, FID, CLS).</p><p>Estratégias incluem: Code Splitting agressivo, Tree Shaking, otimização de assets (WebP/AVIF), prefetching de rotas e estratégias avançadas de cache no edge.</p>",
            links: [
                { texto: "Case de Estudo: 100/100 Lighthouse ↗", url: "#" }
            ],
            propostas: [
                "Auditoria e refatoração de performance em e-commerces.",
                "Implementação de SSR/SSG para SEO técnico."
            ]
        }
    };

    const modalOverlay = document.getElementById('modal-sistema');
    const btnFecharModal = document.getElementById('fechar-modal-btn');
    const bentoItems = document.querySelectorAll('.bento-item');

    const elCaminho = document.getElementById('modal-caminho');
    const elTitulo = document.getElementById('modal-titulo');
    const elArtigo = document.getElementById('modal-artigo');
    const elLinks = document.getElementById('modal-links');
    const elPropostas = document.getElementById('modal-propostas');

    function abrirModal(id) {
        const dados = dadosHabilidades[id];
        if (!dados) return;

        elCaminho.textContent = dados.caminho;
        elTitulo.textContent = dados.titulo;
        elArtigo.innerHTML = dados.artigo;
        
        elLinks.innerHTML = dados.links.map(link => 
            `<a href="${link.url}" target="_blank">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
                ${link.texto}
            </a>`
        ).join('');

        elPropostas.innerHTML = dados.propostas.map(prop => 
            `<li>${prop}</li>`
        ).join('');

        modalOverlay.classList.add('ativo');
        document.body.style.overflow = 'hidden';
    }

    function fecharModal() {
        modalOverlay.classList.remove('ativo');
        document.body.style.overflow = '';
    }

    bentoItems.forEach(item => {
        item.addEventListener('click', () => {
            abrirModal(item.getAttribute('data-habilidade'));
        });
    });

    btnFecharModal.addEventListener('click', fecharModal);
    
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) fecharModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('ativo')) {
            fecharModal();
        }
    });
});
