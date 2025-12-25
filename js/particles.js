// ============================================
// SISTEMA DE PARTÍCULAS INTERATIVAS
// ============================================

class ParticleSystem {
    constructor() {
        this.canvas = document.getElementById('particle-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.mouse = {
            x: 0,
            y: 0,
            radius: 100
        };
        this.isDarkTheme = false;
        
        this.init();
        this.animate();
        this.setupEventListeners();
    }
    
    init() {
        // Configurar canvas para ocupar tela inteira
        this.resizeCanvas();
        
        // Criar partículas iniciais
        this.createParticles();
    }
    
    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createParticles() {
        const particleCount = Math.min(150, Math.floor((window.innerWidth * window.innerHeight) / 8000));
        
        this.particles = [];
        
       for (let i = 0; i < particleCount; i++) {
    const baseSize = Math.random() * 3 + 1;
    const speedMultiplier = Math.random() * 0.5 + 0.5; // 0.5 a 1.0
    
    this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        size: baseSize,
        speedX: (Math.random() - 0.5) * 0.5 * speedMultiplier,
        speedY: (Math.random() - 0.5) * 0.5 * speedMultiplier,
        color: this.isDarkTheme ? 
            `rgba(99, 102, 241, ${Math.random() * 0.4 + 0.1})` : 
            `rgba(99, 102, 241, ${Math.random() * 0.3 + 0.1})`,
        originalSize: baseSize,
        targetSize: baseSize,
        pulseSpeed: Math.random() * 0.02 + 0.01,
        pulseOffset: Math.random() * Math.PI * 2,
        
        // === NOVAS PROPRIEDADES PARA RASTRO ===
        trail: [], // Array para guardar posições anteriores
        maxTrailLength: 8 + Math.floor(Math.random() * 7), // 8-15 pontos
        trailSizeMultiplier: 0.3 + Math.random() * 0.4, // 0.3-0.7
        speedMultiplier: speedMultiplier, // Guardar para cálculo de intensidade
        lastX: 0,
        lastY: 0,
        velocity: 0 // Velocidade atual da partícula
    });
    
    // Inicializar última posição
    this.particles[i].lastX = this.particles[i].x;
    this.particles[i].lastY = this.particles[i].y;
    this.particles[i].originalSize = this.particles[i].size;
    this.particles[i].targetSize = this.particles[i].size;
}
    }
    
    setupEventListeners() {
        // Redimensionar canvas quando janela mudar de tamanho
        window.addEventListener('resize', () => {
            this.resizeCanvas();
            this.createParticles();
        });
        
        // Rastrear movimento do mouse
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
        
        // Rastrear toque em dispositivos móveis
        window.addEventListener('touchmove', (e) => {
            e.preventDefault();
            this.mouse.x = e.touches[0].clientX;
            this.mouse.y = e.touches[0].clientY;
        }, { passive: false });
        
        // Esconder mouse quando sair da janela
        window.addEventListener('mouseout', () => { 
            this.mouse.x = 0;
            this.mouse.y = 0;
        });
    }
    
  updateParticles() {
    for (let i = 0; i < this.particles.length; i++) {
        // 1. DEFINIR 'p' - Isto resolve o erro!
        const p = this.particles[i];
        
        // 2. Código do rastro (se tiveres)
        if (p.trail) {
            const dx = p.x - (p.lastX || p.x);
            const dy = p.y - (p.lastY || p.y);
            p.velocity = Math.sqrt(dx * dx + dy * dy);
            
            if (p.velocity > 0.1 && p.trail) {
                p.trail.push({ x: p.x, y: p.y, size: p.size });
                if (p.trail.length > 10) p.trail.shift();
            }
            p.lastX = p.x;
            p.lastY = p.y;
        }
        
        // 3. Pulsar tamanho
        p.size = p.originalSize + Math.sin(Date.now() * p.pulseSpeed + p.pulseOffset) * 0.5;
        
        // 4. Mover partícula
        p.x += p.speedX;
        p.y += p.speedY;
        
        // 5. COLISÃO COM BORDAS (linhas 150-154)
        if (p.x > this.canvas.width) p.x = 0;
        if (p.x < 0) p.x = this.canvas.width;
        if (p.y > this.canvas.height) p.y = 0;
        if (p.y < 0) p.y = this.canvas.height;
        
        // 6. Interação com mouse (mantém o teu código)
        const dx = this.mouse.x - p.x;
        const dy = this.mouse.y - p.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < this.mouse.radius) {
            const angle = Math.atan2(dy, dx);
            const force = (this.mouse.radius - distance) / this.mouse.radius;
            
            p.x -= Math.cos(angle) * force * 5;
            p.y -= Math.sin(angle) * force * 5;
            p.targetSize = p.originalSize * 2;
        } else {
            p.targetSize = p.originalSize;
        }
        
        // 7. Suavizar tamanho
        p.size += (p.targetSize - p.size) * 0.1;
    }
}
    
    
drawParticles() {
    // Limpar canvas
    this.ctx.fillStyle = this.isDarkTheme ? 'rgba(15, 23, 42, 0.05)' : 'rgba(255, 255, 255, 0.05)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    // === NOVO: Desenhar rastros PRIMEIRO (fica atrás das partículas) ===
    this.drawTrails();
    
    // Depois desenhar conexões
    this.drawConnections();
    
    // Depois desenhar partículas
    for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        
        // Desenhar partícula principal
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        this.ctx.fillStyle = p.color;
        this.ctx.fill();
        
        // Brilho interno (mantém o existente)
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
        this.ctx.fillStyle = this.isDarkTheme ? 
            'rgba(255, 255, 255, 0.3)' : 
            'rgba(255, 255, 255, 0.5)';
        this.ctx.fill();
        
        // === NOVO: Destaque de velocidade (partículas rápidas brilham mais) ===
        if (p.velocity > 0.5) {
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size * 1.5, 0, Math.PI * 2);
            const glowOpacity = Math.min(p.velocity * 0.3, 0.2);
            this.ctx.fillStyle = this.isDarkTheme ?
                `rgba(139, 92, 246, ${glowOpacity})` :
                `rgba(99, 102, 241, ${glowOpacity * 0.5})`;
            this.ctx.fill();
        }
    }
    
    // Desenhar área de efeito do mouse (opcional, para debug)
    // this.drawMouseEffect();
}
    
    drawConnections() {
        // Conectar partículas próximas
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const p1 = this.particles[i];
                const p2 = this.particles[j];
                
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                // Só conectar se estiverem perto
                if (distance < 100) {
                    // Linha mais opaca quanto mais perto
                    const opacity = (1 - distance / 100) * 0.2;
                    
                    this.ctx.beginPath();
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.strokeStyle = this.isDarkTheme ? 
                        `rgba(99, 102, 241, ${opacity})` : 
                        `rgba(99, 102, 241, ${opacity * 0.7})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.stroke();
                }
            }
        }
    }
    // ========== COLOCA ESTE MÉTODO APÓS drawConnections() ==========

drawTrails() {
    for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        
        // 1. Verificar se trail existe
        if (!p.trail) {
            continue; // Esta partícula não tem sistema de rastro
        }
        
        // 2. Verificar se tem pontos suficientes
        if (p.trail.length < 2) {
            continue;
        }
        
        const trailLength = p.trail.length;
        
        // 3. Desenhar cada segmento do rastro
        for (let j = 0; j < trailLength - 1; j++) {
            const currentPoint = p.trail[j];
            const nextPoint = p.trail[j + 1];
            
            // Verificar se os pontos são válidos
            if (!currentPoint || !nextPoint) {
                continue;
            }
            
            // Calcular opacidade
            const opacity = (j / trailLength) * 0.4;
            
            // Calcular cor baseada na velocidade
            const velocityFactor = currentPoint.velocity ? 
                Math.min(currentPoint.velocity * 10, 1) : 0.5;
            
            const brightness = this.isDarkTheme ? 
                150 + Math.floor(velocityFactor * 105) : 
                50 + Math.floor(velocityFactor * 50);
            
            // Desenhar linha do rastro
            this.ctx.beginPath();
            this.ctx.moveTo(currentPoint.x, currentPoint.y);
            this.ctx.lineTo(nextPoint.x, nextPoint.y);
            
            this.ctx.strokeStyle = this.isDarkTheme ?
                `rgba(${brightness}, ${brightness}, 255, ${opacity})` :
                `rgba(99, 102, 241, ${opacity * 0.7})`;
            
            const lineWidth = (currentPoint.size || p.size * 0.5) * (0.5 + velocityFactor * 0.5);
            this.ctx.lineWidth = lineWidth;
            this.ctx.lineCap = 'round';
            this.ctx.stroke();
        }
    }
}
    
    drawMouseEffect() {
        // Desenhar círculo de influência do mouse (apenas para debug)
        this.ctx.beginPath();
        this.ctx.arc(this.mouse.x, this.mouse.y, this.mouse.radius, 0, Math.PI * 2);
        this.ctx.strokeStyle = 'rgba(255, 0, 0, 0.3)';
        this.ctx.lineWidth = 1;
        this.ctx.stroke();
    }
    
    animate() {
        this.updateParticles();
        this.drawParticles();
        requestAnimationFrame(() => this.animate());
    }
    
    setTheme(isDark) {
        this.isDarkTheme = isDark;
        this.createParticles(); // Recriar partículas com cores do tema
    }
    
    // Método para criar explosão de partículas (efeito especial)
    createExplosion(x, y, count = 30) {
        for (let i = 0; i < count; i++) {
            this.particles.push({
                x: x,
                y: y,
                size: Math.random() * 4 + 2,
                speedX: (Math.random() - 0.5) * 4,
                speedY: (Math.random() - 0.5) * 4,
                color: this.isDarkTheme ? 
                    `rgba(236, 72, 153, ${Math.random() * 0.5 + 0.3})` : 
                    `rgba(236, 72, 153, ${Math.random() * 0.4 + 0.2})`,
                originalSize: 0,
                targetSize: 0,
                pulseSpeed: Math.random() * 0.05 + 0.02,
                pulseOffset: Math.random() * Math.PI * 2,
                lifetime: 100 // Frames até desaparecer
            });
            
            const index = this.particles.length - 1;
            this.particles[index].originalSize = this.particles[index].size;
            this.particles[index].targetSize = this.particles[index].size;
        }
    }
}

// ============================================
// INICIALIZAÇÃO DO SISTEMA DE PARTÍCULAS
// ============================================

let particleSystem;

// Iniciar quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    particleSystem = new ParticleSystem();
    
    // Exportar para uso global (se necessário)
    window.particleSystem = particleSystem;
    
    console.log('✅ Sistema de partículas inicializado!');
});

// Exportar para outros arquivos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ParticleSystem;
}