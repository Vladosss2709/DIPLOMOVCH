document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        showWelcomeModal();
    }, 500);
    
    function showWelcomeModal() {
        if (document.getElementById('welcomeModalOverlay')) {
            return;
        }
        
        const modalHTML = `
            <div class="welcome-modal-overlay" id="welcomeModalOverlay">
                <!-- Видео фон -->
                <div class="welcome-video-background">
                    <video autoplay muted loop playsinline id="welcomeVideo">
                        <source src="video/race-bg.mp4" type="video/mp4">
                        <!-- Если видео не загрузится, будет фон с градиентом -->
                    </video>
                    <div class="video-overlay"></div>
                </div>
                
                <div class="welcome-modal-container glass-effect">
                    <button class="welcome-modal-close" id="welcomeModalClose">&times;</button>
                    <div class="welcome-modal-content">
                        <h1 class="welcome-title">
                            Добро пожаловать !
                        </h1>
                        <p class="welcome-subtitle">
                            Официальный сайт чемпионата России по шоссейно-кольцевым мотогонкам
                        </p>
                        <div class="welcome-features">
                            <div class="welcome-feature">
                                <i class="fas fa-tachometer-alt"></i>
                                <span>Скорость до 370+ км/ч</span>
                            </div>
                            <div class="welcome-feature">
                                <i class="fas fa-leaf"></i>
                                <span>Экологичные технологии</span>
                            </div>
                            <div class="welcome-feature">
                                <i class="fas fa-trophy"></i>
                                <span>5 этапов в 2026</span>
                            </div>
                            <div class="welcome-feature">
                                <i class="fas fa-users"></i>
                                <span>25 команд-участниц</span>
                            </div>
                        </div>
                        <div class="welcome-quote">
                            <i class="fas fa-quote-left"></i>
                            <p>Новая эра мотоциклетных гонок начинается здесь!</p>
                        </div>
                        <button class="welcome-btn" id="welcomeBtnStart">
                            НАЧАТЬ ПУТЕШЕСТВИЕ <i class="fas fa-arrow-right"></i>
                        </button>
                        <p class="welcome-hint">
                            Следите за расписанием этапов и покупайте официальный мерч
                        </p>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        if (!document.getElementById('welcomeModalStyles')) {
            const style = document.createElement('style');
            style.id = 'welcomeModalStyles';
            style.textContent = `
                .welcome-modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    z-index: 10000;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    animation: fadeIn 0.5s ease;
                }
                
                .welcome-video-background {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    overflow: hidden;
                    z-index: 1;
                }
                
                .welcome-video-background video {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    min-width: 100%;
                    min-height: 100%;
                    width: auto;
                    height: auto;
                    transform: translateX(-50%) translateY(-50%);
                    object-fit: cover;
                }
                
                .video-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.6);
                    z-index: 2;
                }
                
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                
                .welcome-modal-container.glass-effect {
                    position: relative;
                    z-index: 3;
                    max-width: 600px;
                    width: 90%;
                    background: rgba(20, 20, 20, 0.4);
                    backdrop-filter: blur(12px);
                    -webkit-backdrop-filter: blur(12px);
                    border-radius: 24px;
                    border: 2px solid rgba(207, 0, 0, 0.5);
                    box-shadow: 0 0 50px rgba(207, 0, 0, 0.3);
                    animation: slideUp 0.5s ease;
                }
                
                @keyframes slideUp {
                    from {
                        transform: translateY(50px);
                        opacity: 0;
                    }
                    to {
                        transform: translateY(0);
                        opacity: 1;
                    }
                }
                
                .welcome-modal-close {
                    position: absolute;
                    top: 15px;
                    right: 20px;
                    background: rgba(0, 0, 0, 0.5);
                    backdrop-filter: blur(4px);
                    border: none;
                    color: #aaa;
                    font-size: 28px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    z-index: 10;
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                
                .welcome-modal-close:hover {
                    color: #CF0000;
                    background: rgba(207, 0, 0, 0.2);
                    transform: scale(1.1);
                }
                
                .welcome-modal-content {
                    padding: 40px 35px;
                    text-align: center;
                }
                
                .welcome-title {
                    font-size: 2rem;
                    margin-bottom: 15px;
                    color: white;
                    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
                }
                
                .welcome-title .red-text {
                    color: #CF0000;
                }
                
                .welcome-title .year-text {
                    color: #CF0000;
                    font-weight: 800;
                }
                
                .welcome-subtitle {
                    color: rgba(255, 255, 255, 0.9);
                    font-size: 1rem;
                    margin-bottom: 30px;
                    line-height: 1.5;
                    text-shadow: 0 1px 5px rgba(0, 0, 0, 0.3);
                }
                
                .welcome-features {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 15px;
                    margin-bottom: 30px;
                }
                
                .welcome-feature {
                    background: rgba(0, 0, 0, 0.5);
                    backdrop-filter: blur(4px);
                    padding: 12px;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                    font-size: 0.9rem;
                    color: #fff;
                    transition: all 0.3s ease;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                }
                
                .welcome-feature:hover {
                    background: rgba(207, 0, 0, 0.3);
                    transform: translateY(-2px);
                    border-color: rgba(207, 0, 0, 0.5);
                }
                
                .welcome-feature i {
                    color: #CF0000;
                    font-size: 1.2rem;
                }
                
                .welcome-quote {
                    background: rgba(0, 0, 0, 0.5);
                    backdrop-filter: blur(4px);
                    padding: 20px;
                    border-radius: 16px;
                    margin-bottom: 30px;
                    border-left: 4px solid #CF0000;
                }
                
                .welcome-quote i {
                    color: #CF0000;
                    font-size: 1.5rem;
                    margin-right: 10px;
                    opacity: 0.9;
                }
                
                .welcome-quote p {
                    display: inline;
                    font-size: 1rem;
                    font-style: italic;
                    color: #fff;
                    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
                }
                
                .welcome-btn {
                    background: #CF0000;
                    color: white;
                    border: none;
                    padding: 14px 35px;
                    font-size: 1rem;
                    font-weight: 600;
                    border-radius: 40px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    margin-bottom: 15px;
                    letter-spacing: 1px;
                }
                
                .welcome-btn:hover {
                    background: #FF3333;
                    transform: translateY(-3px);
                    box-shadow: 0 5px 20px rgba(207, 0, 0, 0.4);
                }
                
                .welcome-btn:hover i {
                    transform: translateX(5px);
                }
                
                .welcome-btn i {
                    margin-left: 8px;
                    transition: transform 0.3s ease;
                }
                
                .welcome-hint {
                    color: rgba(255, 255, 255, 0.6);
                    font-size: 0.75rem;
                    margin-top: 10px;
                }
                
                /* Адаптивность */
                @media (max-width: 550px) {
                    .welcome-modal-content {
                        padding: 30px 20px;
                    }
                    
                    .welcome-title {
                        font-size: 1.5rem;
                    }
                    
                    .welcome-features {
                        grid-template-columns: 1fr;
                        gap: 10px;
                    }
                    
                    .welcome-feature {
                        justify-content: flex-start;
                        padding: 10px 15px;
                    }
                    
                    .welcome-quote p {
                        font-size: 0.85rem;
                    }
                    
                    .welcome-btn {
                        padding: 12px 25px;
                        font-size: 0.9rem;
                    }
                }
                
                @media (max-width: 380px) {
                    .welcome-title {
                        font-size: 1.2rem;
                    }
                    
                    .welcome-subtitle {
                        font-size: 0.85rem;
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        const overlay = document.getElementById('welcomeModalOverlay');
        const closeBtn = document.getElementById('welcomeModalClose');
        const startBtn = document.getElementById('welcomeBtnStart');
        
        const video = document.getElementById('welcomeVideo');
        if (video) {
            video.addEventListener('error', function() {
                // Если видео не загрузилось, скрываем видео блок
                const videoBg = document.querySelector('.welcome-video-background');
                if (videoBg) {
                    videoBg.style.display = 'none';
                }
            });
        }
        
        function closeModal() {
            if (!overlay) return;
            
            if (video && video.pause) {
                video.pause();
            }
            
            overlay.style.animation = 'fadeOut 0.3s ease';
            
            const fadeOutStyle = document.getElementById('fadeOutStyle');
            if (!fadeOutStyle) {
                const newFadeOutStyle = document.createElement('style');
                newFadeOutStyle.id = 'fadeOutStyle';
                newFadeOutStyle.textContent = `
                    @keyframes fadeOut {
                        from { opacity: 1; }
                        to { opacity: 0; }
                    }
                `;
                document.head.appendChild(newFadeOutStyle);
            }
            
            setTimeout(() => {
                if (overlay && overlay.remove) {
                    overlay.remove();
                }
            }, 300);
        }
        
        if (closeBtn) {
            closeBtn.addEventListener('click', closeModal);
        }
        
        if (startBtn) {
            startBtn.addEventListener('click', closeModal);
        }
        
        if (overlay) {
            overlay.addEventListener('click', function(e) {
                if (e.target === overlay) {
                    closeModal();
                }
            });
        }
        
        const escHandler = function(e) {
            if (e.key === 'Escape' && overlay) {
                closeModal();
                document.removeEventListener('keydown', escHandler);
            }
        };
        document.addEventListener('keydown', escHandler);
    }
});