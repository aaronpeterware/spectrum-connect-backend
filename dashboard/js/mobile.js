/* ========================================
   SPECTRUM CONNECT - MOBILE JAVASCRIPT
   Skool-style 4-item bottom navigation
   ======================================== */

(function() {
    'use strict';

    // ========================================
    // MOBILE NAVIGATION COMPONENT (4 items)
    // Home | Chat | Notifications | Profile
    // ========================================

    const mobileNavHTML = `
        <nav class="mobile-nav">
            <div class="mobile-nav-inner">
                <a href="community.html" class="mobile-nav-item" data-page="home">
                    <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                        <polyline points="9 22 9 12 15 12 15 22"/>
                    </svg>
                </a>
                <a href="messages.html" class="mobile-nav-item" data-page="messages">
                    <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                    </svg>
                </a>
                <a href="notifications.html" class="mobile-nav-item" data-page="notifications">
                    <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                        <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                    </svg>
                    <span class="mobile-nav-badge" id="mobileNavNotifBadge" style="display:none;"></span>
                </a>
                <a href="settings.html" class="mobile-nav-item" data-page="profile">
                    <div class="mobile-nav-avatar" id="mobileNavAvatar">SC</div>
                </a>
            </div>
        </nav>
    `;

    const mobileHeaderHTML = `
        <header class="mobile-header">
            <div class="mobile-header-left">
                <button class="mobile-hamburger-btn" onclick="openMobileMenu()">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="3" y1="6" x2="21" y2="6"/>
                        <line x1="3" y1="12" x2="21" y2="12"/>
                        <line x1="3" y1="18" x2="21" y2="18"/>
                    </svg>
                </button>
                <a href="community.html" class="mobile-logo">
                    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M25 70 Q5 50 25 30 Q45 10 50 35 Q55 10 75 30 Q95 50 75 70 Q55 90 50 65 Q45 90 25 70"
                              stroke="url(#mobileGrad1)" stroke-width="12" fill="none" stroke-linecap="round" opacity="0.8"/>
                        <path d="M30 65 Q15 45 35 30 Q55 15 60 40 Q65 15 80 35 Q95 55 75 70 Q55 85 50 60"
                              stroke="url(#mobileGrad2)" stroke-width="10" fill="none" stroke-linecap="round" opacity="0.8" transform="translate(5, -5)"/>
                        <defs>
                            <linearGradient id="mobileGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style="stop-color:#9B7BB8"/>
                                <stop offset="100%" style="stop-color:#7B5B98"/>
                            </linearGradient>
                            <linearGradient id="mobileGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style="stop-color:#5BBBB0"/>
                                <stop offset="100%" style="stop-color:#3B9B90"/>
                            </linearGradient>
                        </defs>
                    </svg>
                    <span class="mobile-logo-text">Spectrum Connect</span>
                </a>
            </div>
            <div class="mobile-header-actions">
                <button class="mobile-header-btn" onclick="openMobileSearch()">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"/>
                        <path d="M21 21l-4.35-4.35"/>
                    </svg>
                </button>
                <button class="mobile-header-btn" onclick="openMobileOptions()">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="5" r="1"/>
                        <circle cx="12" cy="12" r="1"/>
                        <circle cx="12" cy="19" r="1"/>
                    </svg>
                </button>
            </div>
        </header>
    `;

    const mobileMenuHTML = `
        <div class="mobile-menu-overlay" id="mobileMenuOverlay" onclick="closeMobileMenu()"></div>
        <div class="mobile-menu" id="mobileMenu">
            <div class="mobile-menu-header">
                <div class="mobile-menu-user">
                    <div class="mobile-menu-avatar" id="mobileMenuAvatar">SC</div>
                    <div class="mobile-menu-user-info">
                        <div class="mobile-menu-name" id="mobileMenuName">User</div>
                        <div class="mobile-menu-level">Level 3 Member</div>
                    </div>
                </div>
                <button class="mobile-menu-close" onclick="closeMobileMenu()">&times;</button>
            </div>
            <nav class="mobile-menu-nav">
                <a href="learning.html" class="mobile-menu-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                    </svg>
                    Classroom
                </a>
                <a href="companion.html" class="mobile-menu-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                    AI Companion
                </a>
                <a href="matches.html" class="mobile-menu-item mobile-menu-item-highlight">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#FF6B9D" stroke-width="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="#FF6B9D"/>
                    </svg>
                    <span style="background: linear-gradient(135deg, #FF6B9D 0%, #6C63FF 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; font-weight: 600;">Find Matches</span>
                </a>
                <div class="mobile-menu-divider"></div>
                <a href="progress.html" class="mobile-menu-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="12" y1="20" x2="12" y2="10"/>
                        <line x1="18" y1="20" x2="18" y2="4"/>
                        <line x1="6" y1="20" x2="6" y2="16"/>
                    </svg>
                    My Progress
                </a>
                <a href="achievements.html" class="mobile-menu-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="8" r="7"/>
                        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
                    </svg>
                    Achievements
                </a>
                <a href="resources.html" class="mobile-menu-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                        <polyline points="14 2 14 8 20 8"/>
                    </svg>
                    Resources
                </a>
                <div class="mobile-menu-divider"></div>
                <a href="store.html" class="mobile-menu-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="9" cy="21" r="1"/>
                        <circle cx="20" cy="21" r="1"/>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                    </svg>
                    Store
                </a>
                <a href="settings.html" class="mobile-menu-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="3"/>
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                    </svg>
                    Settings
                </a>
                <a href="help.html" class="mobile-menu-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"/>
                        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                        <line x1="12" y1="17" x2="12.01" y2="17"/>
                    </svg>
                    Help & Support
                </a>
            </nav>
            <div class="mobile-menu-footer">
                <button class="mobile-logout-btn" onclick="handleLogout()">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                        <polyline points="16 17 21 12 16 7"/>
                        <line x1="21" y1="12" x2="9" y2="12"/>
                    </svg>
                    Sign Out
                </button>
            </div>
        </div>
    `;

    // Mobile CSS Styles
    const mobileCSS = `
        <style id="mobileStyles">
            /* ========================================
               MOBILE HEADER
               ======================================== */
            .mobile-header {
                position: fixed !important;
                top: 0 !important;
                left: 0 !important;
                right: 0 !important;
                height: 60px !important;
                background: white !important;
                display: flex !important;
                align-items: center !important;
                justify-content: space-between !important;
                padding: 0 12px !important;
                padding-top: env(safe-area-inset-top, 0px) !important;
                z-index: 1000 !important;
                border-bottom: 1px solid var(--gray-200, #e2e8f0) !important;
                box-shadow: 0 2px 10px rgba(0,0,0,0.05) !important;
            }

            .mobile-header-left {
                display: flex !important;
                align-items: center !important;
                gap: 12px !important;
            }

            .mobile-hamburger-btn {
                width: 44px !important;
                height: 44px !important;
                min-width: 44px !important;
                min-height: 44px !important;
                border: none !important;
                background: var(--gray-100, #f1f5f9) !important;
                cursor: pointer !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                border-radius: 10px !important;
                padding: 0 !important;
            }

            .mobile-hamburger-btn:active {
                background: var(--gray-200, #e2e8f0) !important;
            }

            .mobile-hamburger-btn svg {
                width: 24px !important;
                height: 24px !important;
                min-width: 24px !important;
                min-height: 24px !important;
                color: var(--gray-700, #334155) !important;
                stroke: var(--gray-700, #334155) !important;
                stroke-width: 2px !important;
            }

            .mobile-logo {
                display: flex !important;
                align-items: center !important;
                gap: 8px !important;
                text-decoration: none !important;
            }

            .mobile-logo svg {
                width: 32px !important;
                height: 32px !important;
                min-width: 32px !important;
                min-height: 32px !important;
            }

            .mobile-logo-text {
                font-weight: 700 !important;
                font-size: 1rem !important;
                color: var(--gray-900, #0f172a) !important;
            }

            .mobile-header-actions {
                display: flex !important;
                align-items: center !important;
                gap: 8px !important;
            }

            .mobile-header-btn {
                width: 44px !important;
                height: 44px !important;
                min-width: 44px !important;
                min-height: 44px !important;
                border: none !important;
                background: var(--gray-100, #f1f5f9) !important;
                cursor: pointer !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                border-radius: 10px !important;
                padding: 0 !important;
            }

            .mobile-header-btn:active {
                background: var(--gray-200, #e2e8f0) !important;
            }

            .mobile-header-btn svg {
                width: 24px !important;
                height: 24px !important;
                min-width: 24px !important;
                min-height: 24px !important;
                color: var(--gray-700, #334155) !important;
                stroke: var(--gray-700, #334155) !important;
                stroke-width: 2px !important;
            }

            /* ========================================
               MOBILE BOTTOM NAVIGATION (4 items - icons only)
               CRITICAL: These styles ensure the nav NEVER detaches from bottom
               ======================================== */
            .mobile-nav {
                position: fixed !important;
                bottom: 0 !important;
                left: 0 !important;
                right: 0 !important;
                top: auto !important;
                height: auto !important;
                min-height: 48px !important;
                background: white !important;
                border-top: 1px solid var(--gray-100, #f3f4f6) !important;
                z-index: 9999 !important;
                padding-bottom: env(safe-area-inset-bottom, 0px) !important;
                /* GPU acceleration to prevent detachment during scroll */
                -webkit-transform: translate3d(0, 0, 0) !important;
                transform: translate3d(0, 0, 0) !important;
                -webkit-backface-visibility: hidden !important;
                backface-visibility: hidden !important;
                will-change: transform !important;
                contain: layout style !important;
            }

            .mobile-nav-inner {
                display: flex !important;
                align-items: center !important;
                justify-content: space-around !important;
                height: 48px !important;
                padding: 0 12px !important;
                max-width: 400px !important;
                margin: 0 auto !important;
            }

            .mobile-nav-item {
                flex: 1 !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                text-decoration: none !important;
                color: var(--gray-400, #9ca3af) !important;
                padding: 6px 0 !important;
                min-width: 52px !important;
                min-height: 40px !important;
                position: relative !important;
                transition: color 0.2s ease !important;
            }

            .mobile-nav-item .nav-icon {
                width: 22px !important;
                height: 22px !important;
                min-width: 22px !important;
                min-height: 22px !important;
                stroke-width: 1.75 !important;
                transition: all 0.2s ease !important;
            }

            .mobile-nav-item.active {
                color: var(--gray-900, #0f172a) !important;
            }

            .mobile-nav-item.active .nav-icon {
                stroke-width: 2.25 !important;
            }

            .mobile-nav-avatar {
                width: 26px !important;
                height: 26px !important;
                border-radius: 50% !important;
                background: linear-gradient(135deg, #6C63FF 0%, #FF6B9D 100%) !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                color: white !important;
                font-size: 0.6rem !important;
                font-weight: 600 !important;
                overflow: hidden !important;
                border: 2px solid transparent !important;
                transition: border-color 0.2s ease !important;
            }

            .mobile-nav-item.active .mobile-nav-avatar {
                border-color: var(--primary, #6C63FF) !important;
            }

            .mobile-nav-avatar img {
                width: 100% !important;
                height: 100% !important;
                object-fit: cover !important;
            }

            .mobile-nav-badge {
                position: absolute !important;
                top: 4px !important;
                right: 50% !important;
                transform: translateX(16px) !important;
                min-width: 16px !important;
                height: 16px !important;
                background: #ef4444 !important;
                color: white !important;
                border-radius: 8px !important;
                font-size: 0.6rem !important;
                font-weight: 700 !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                padding: 0 4px !important;
                border: 1.5px solid white !important;
            }

            /* ========================================
               MOBILE SLIDE-OUT MENU
               ======================================== */
            .mobile-menu-overlay {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0,0,0,0.5);
                z-index: 9990;
                opacity: 0;
                visibility: hidden;
                transition: opacity 0.3s ease, visibility 0.3s ease;
                -webkit-tap-highlight-color: transparent;
            }

            .mobile-menu-overlay.active {
                opacity: 1;
                visibility: visible;
            }

            .mobile-menu {
                position: fixed;
                top: 0;
                left: 0;
                width: 280px;
                height: 100vh;
                height: 100dvh;
                background: white;
                z-index: 9991;
                transform: translateX(-100%);
                transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                display: flex;
                flex-direction: column;
                box-shadow: 5px 0 25px rgba(0,0,0,0.15);
                padding-top: env(safe-area-inset-top, 0px);
                overflow: hidden;
            }

            .mobile-menu.active {
                transform: translateX(0);
            }

            .mobile-menu-header {
                padding: 16px 12px;
                border-bottom: 1px solid var(--gray-200, #e2e8f0);
                display: flex;
                justify-content: space-between;
                align-items: center;
            }

            .mobile-menu-user {
                display: flex;
                align-items: center;
                gap: 10px;
            }

            .mobile-menu-avatar {
                width: 40px;
                height: 40px;
                border-radius: 50%;
                background: linear-gradient(135deg, #6C63FF 0%, #FF6B9D 100%);
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-weight: 600;
                font-size: 0.9rem;
                overflow: hidden;
            }

            .mobile-menu-avatar img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }

            .mobile-menu-user-info {
                flex: 1;
            }

            .mobile-menu-name {
                font-weight: 600;
                color: var(--gray-900, #0f172a);
            }

            .mobile-menu-level {
                font-size: 0.8rem;
                color: var(--gray-500, #64748b);
            }

            .mobile-menu-close {
                width: 40px;
                height: 40px;
                min-width: 40px;
                min-height: 40px;
                border: none;
                background: var(--gray-100, #f1f5f9);
                border-radius: 50%;
                font-size: 1.5rem;
                color: var(--gray-600, #475569);
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                -webkit-tap-highlight-color: transparent;
                flex-shrink: 0;
            }

            .mobile-menu-close:active {
                background: var(--gray-200, #e2e8f0);
                transform: scale(0.95);
            }

            .mobile-menu-nav {
                flex: 1;
                padding: 8px 0;
                overflow-y: auto;
                -webkit-overflow-scrolling: touch;
                overscroll-behavior: contain;
            }

            .mobile-menu-item {
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 12px;
                color: var(--gray-700, #334155);
                text-decoration: none;
                font-weight: 500;
                font-size: 0.9rem;
                transition: all 0.2s;
            }

            .mobile-menu-item-highlight {
                background: linear-gradient(135deg, rgba(255, 107, 157, 0.1) 0%, rgba(108, 99, 255, 0.1) 100%);
                border-radius: 8px;
                margin: 4px 8px;
            }

            .mobile-menu-item:active {
                background: var(--gray-100, #f1f5f9);
            }

            .mobile-menu-item svg {
                width: 22px;
                height: 22px;
                color: var(--gray-500, #64748b);
            }

            .mobile-menu-divider {
                height: 1px;
                background: var(--gray-200, #e2e8f0);
                margin: 8px 12px;
            }

            .mobile-menu-footer {
                padding: 12px;
                border-top: 1px solid var(--gray-200, #e2e8f0);
            }

            .mobile-logout-btn {
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
                width: 100%;
                padding: 12px;
                background: var(--gray-100, #f1f5f9);
                border: none;
                border-radius: 8px;
                color: var(--gray-700, #334155);
                font-weight: 500;
                cursor: pointer;
            }

            .mobile-logout-btn svg {
                width: 20px;
                height: 20px;
            }

            /* ========================================
               TOAST NOTIFICATIONS
               ======================================== */
            .toast-container {
                position: fixed;
                top: 80px;
                left: 50%;
                transform: translateX(-50%);
                z-index: 9999;
            }

            .toast {
                background: #333;
                color: white;
                padding: 12px 24px;
                border-radius: 8px;
                margin-bottom: 8px;
                font-size: 0.9rem;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                transition: opacity 0.3s, transform 0.3s;
            }

            .toast.success { background: #10b981; }
            .toast.error { background: #ef4444; }
            .toast.warning { background: #f59e0b; }

            /* Hide mobile elements on desktop */
            @media (min-width: 769px) {
                .mobile-header,
                .mobile-nav,
                .mobile-menu,
                .mobile-menu-overlay {
                    display: none !important;
                }
            }

            /* Mobile-specific adjustments */
            @media (max-width: 768px) {
                .sidebar {
                    display: none !important;
                }
                .main-content,
                main,
                .content,
                .page-content {
                    margin-left: 0 !important;
                    padding-top: 76px !important;
                    padding-bottom: 80px !important;
                }
            }
        </style>
    `;

    // ========================================
    // INITIALIZATION
    // ========================================

    function initMobile() {
        // Only init on mobile
        if (window.innerWidth > 768) return;

        // Inject mobile styles
        if (!document.getElementById('mobileStyles')) {
            document.head.insertAdjacentHTML('beforeend', mobileCSS);
        }

        // Add mobile header if not exists (skip if page has its own header)
        const existingHeader = document.querySelector('.mobile-header, .top-header');
        if (!existingHeader && !document.querySelector('[data-no-mobile-header]')) {
            document.body.insertAdjacentHTML('afterbegin', mobileHeaderHTML);
        }

        // Replace any existing bottom nav with consistent mobile nav
        // Remove old bottom navs to ensure consistency across all pages
        const oldBottomNav = document.querySelector('.bottom-nav');
        if (oldBottomNav) {
            oldBottomNav.remove();
        }

        // Also remove .mobile-bottom-nav (old inconsistent nav style)
        const oldMobileBottomNav = document.querySelector('.mobile-bottom-nav');
        if (oldMobileBottomNav) {
            oldMobileBottomNav.remove();
        }

        // Add mobile nav if not exists (skip if explicitly marked to exclude)
        const existingMobileNav = document.querySelector('.mobile-nav');
        if (!existingMobileNav && !document.querySelector('[data-no-mobile-nav]')) {
            document.body.insertAdjacentHTML('beforeend', mobileNavHTML);
        }

        // Add mobile menu if not exists
        if (!document.getElementById('mobileMenu')) {
            document.body.insertAdjacentHTML('beforeend', mobileMenuHTML);
        }

        // Set active nav item
        setActiveNavItem();

        // Load user data into mobile components
        loadMobileUserData();

        // Update notification badge
        updateMobileNotificationBadge();

        // Setup touch interactions
        setupTouchInteractions();
    }

    function setActiveNavItem() {
        const path = window.location.pathname;
        const navItems = document.querySelectorAll('.mobile-nav-item');

        navItems.forEach(item => {
            item.classList.remove('active');
            const href = item.getAttribute('href');
            const page = item.dataset.page;

            // Check for exact match or page-based match
            if (path === href ||
                (page === 'home' && (path.includes('community') || path === '' || path === 'index.html')) ||
                (page === 'messages' && path.includes('messages')) ||
                (page === 'notifications' && path.includes('notifications')) ||
                (page === 'profile' && (path.includes('profile') || path.includes('settings')))) {
                item.classList.add('active');
            }
        });
    }

    function loadMobileUserData() {
        const onboardingData = JSON.parse(localStorage.getItem('spectrumOnboarding') || '{}');
        const profileData = JSON.parse(localStorage.getItem('spectrum_user_profile') || localStorage.getItem('spectrumProfile') || '{}');

        const userName = profileData.fullName ||
                       profileData.name ||
                       localStorage.getItem('spectrum_user_name') ||
                       localStorage.getItem('ielts_user_name') ||
                       onboardingData.name ||
                       'User';
        const userPhoto = profileData.avatar || onboardingData.photo || null;
        const initials = userName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() || 'SC';

        // Update menu elements
        const nameEl = document.getElementById('mobileMenuName');
        const menuAvatarEl = document.getElementById('mobileMenuAvatar');
        const navAvatarEl = document.getElementById('mobileNavAvatar');

        if (nameEl) nameEl.textContent = userName.split(' ')[0];

        if (menuAvatarEl) {
            if (userPhoto) {
                menuAvatarEl.innerHTML = `<img src="${userPhoto}" alt="Profile">`;
            } else {
                menuAvatarEl.textContent = initials;
            }
        }

        if (navAvatarEl) {
            if (userPhoto) {
                navAvatarEl.innerHTML = `<img src="${userPhoto}" alt="Profile">`;
            } else {
                navAvatarEl.textContent = initials;
            }
        }
    }

    function updateMobileNotificationBadge() {
        const notifications = JSON.parse(localStorage.getItem('spectrumNotifications') || '[]');
        const unreadCount = notifications.filter(n => !n.read).length;
        const badge = document.getElementById('mobileNavNotifBadge');

        if (badge) {
            // ONLY show badge when there are actual unread notifications
            // Never show badge for 0 count
            if (unreadCount > 0) {
                badge.textContent = unreadCount > 9 ? '9+' : unreadCount.toString();
                badge.style.display = 'flex';
                badge.style.visibility = 'visible';
            } else {
                badge.style.display = 'none';
                badge.style.visibility = 'hidden';
                badge.textContent = '';
            }
        }
    }

    // Make function globally accessible for other pages to call
    window.updateMobileNotificationBadge = updateMobileNotificationBadge;

    // ========================================
    // MOBILE MENU FUNCTIONS
    // ========================================

    window.openMobileMenu = function() {
        document.getElementById('mobileMenu')?.classList.add('active');
        document.getElementById('mobileMenuOverlay')?.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    window.closeMobileMenu = function() {
        document.getElementById('mobileMenu')?.classList.remove('active');
        document.getElementById('mobileMenuOverlay')?.classList.remove('active');
        document.body.style.overflow = '';
    };

    window.openMobileSearch = function() {
        // Check if page has its own search modal first
        const pageSearchModal = document.getElementById('searchModal');
        if (pageSearchModal) {
            pageSearchModal.classList.add('active');
            const searchInput = document.getElementById('searchInput');
            if (searchInput) searchInput.focus();
            return;
        }

        // Use global search modal
        let globalSearch = document.getElementById('globalSearchModal');
        if (!globalSearch) {
            createGlobalSearchModal();
            globalSearch = document.getElementById('globalSearchModal');
        }
        globalSearch.classList.add('active');
        document.getElementById('globalSearchInput').focus();
        document.body.style.overflow = 'hidden';
    };

    window.closeGlobalSearch = function() {
        const modal = document.getElementById('globalSearchModal');
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    function createGlobalSearchModal() {
        const modalHTML = `
            <div class="global-search-modal" id="globalSearchModal">
                <div class="global-search-header">
                    <div class="global-search-input-wrap">
                        <svg class="global-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="11" cy="11" r="8"/>
                            <path d="M21 21l-4.35-4.35"/>
                        </svg>
                        <input type="text" id="globalSearchInput" class="global-search-input" placeholder="Search..." autocomplete="off">
                        <button class="global-search-close" onclick="closeGlobalSearch()">Cancel</button>
                    </div>
                </div>
                <div class="global-search-content">
                    <div class="global-search-quick" id="searchQuickLinks">
                        <div class="search-section-title">Popular</div>
                        <a href="companion.html" class="search-quick-item">
                            <span class="search-quick-icon">💕</span>
                            <span>AI Companions</span>
                        </a>
                        <a href="learning.html" class="search-quick-item">
                            <span class="search-quick-icon">📚</span>
                            <span>Classroom</span>
                        </a>
                        <a href="community.html" class="search-quick-item">
                            <span class="search-quick-icon">👥</span>
                            <span>Community</span>
                        </a>
                        <a href="store.html" class="search-quick-item">
                            <span class="search-quick-icon">🛒</span>
                            <span>Store</span>
                        </a>
                        <div class="search-section-title" style="margin-top: 16px;">Courses</div>
                        <a href="learning.html#fundamentals" class="search-quick-item">
                            <span class="search-quick-icon">💝</span>
                            <span>Dating Fundamentals</span>
                        </a>
                        <a href="learning.html#conversation" class="search-quick-item">
                            <span class="search-quick-icon">🗣️</span>
                            <span>Conversation Mastery</span>
                        </a>
                        <a href="learning.html#confidence" class="search-quick-item">
                            <span class="search-quick-icon">💪</span>
                            <span>Building Confidence</span>
                        </a>
                        <div class="search-section-title" style="margin-top: 16px;">Account</div>
                        <a href="settings.html" class="search-quick-item">
                            <span class="search-quick-icon">⚙️</span>
                            <span>Settings</span>
                        </a>
                        <a href="progress.html" class="search-quick-item">
                            <span class="search-quick-icon">📊</span>
                            <span>My Progress</span>
                        </a>
                    </div>
                    <div class="global-search-results" id="searchResults" style="display: none;">
                        <div class="search-section-title">Results</div>
                        <div id="searchResultsList"></div>
                    </div>
                </div>
            </div>
        `;

        const modalCSS = `
            <style id="globalSearchStyles">
                .global-search-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: white;
                    z-index: 10000;
                    display: none;
                    flex-direction: column;
                }
                .global-search-modal.active {
                    display: flex;
                }
                .global-search-header {
                    padding: 12px;
                    padding-top: calc(12px + env(safe-area-inset-top, 0px));
                    border-bottom: 1px solid var(--gray-200, #e2e8f0);
                    background: white;
                }
                .global-search-input-wrap {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    background: var(--gray-100, #f1f5f9);
                    border-radius: 12px;
                    padding: 0 12px;
                }
                .global-search-icon {
                    width: 20px;
                    height: 20px;
                    color: var(--gray-400, #94a3b8);
                    flex-shrink: 0;
                }
                .global-search-input {
                    flex: 1;
                    border: none;
                    background: transparent;
                    padding: 14px 0;
                    font-size: 16px;
                    outline: none;
                    color: var(--gray-900, #0f172a);
                }
                .global-search-input::placeholder {
                    color: var(--gray-400, #94a3b8);
                }
                .global-search-close {
                    border: none;
                    background: transparent;
                    color: var(--primary, #6C63FF);
                    font-size: 16px;
                    font-weight: 600;
                    cursor: pointer;
                    padding: 8px;
                    white-space: nowrap;
                }
                .global-search-content {
                    flex: 1;
                    overflow-y: auto;
                    padding: 16px;
                }
                .search-section-title {
                    font-size: 12px;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    color: var(--gray-400, #94a3b8);
                    margin-bottom: 12px;
                }
                .search-quick-item {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 14px;
                    background: var(--gray-50, #f8fafc);
                    border-radius: 12px;
                    margin-bottom: 8px;
                    text-decoration: none;
                    color: var(--gray-900, #0f172a);
                    font-weight: 500;
                    transition: background 0.2s;
                }
                .search-quick-item:active {
                    background: var(--gray-100, #f1f5f9);
                }
                .search-quick-icon {
                    font-size: 20px;
                }
                .search-result-item {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 12px;
                    border-radius: 12px;
                    margin-bottom: 8px;
                    text-decoration: none;
                    color: var(--gray-900, #0f172a);
                    transition: background 0.2s;
                }
                .search-result-item:active {
                    background: var(--gray-100, #f1f5f9);
                }
                .search-result-icon {
                    width: 44px;
                    height: 44px;
                    border-radius: 12px;
                    background: var(--gray-100, #f1f5f9);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 20px;
                    flex-shrink: 0;
                }
                .search-result-icon img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    border-radius: 12px;
                }
                .search-result-info {
                    flex: 1;
                    min-width: 0;
                }
                .search-result-title {
                    font-weight: 600;
                    font-size: 15px;
                    margin-bottom: 2px;
                }
                .search-result-subtitle {
                    font-size: 13px;
                    color: var(--gray-500, #64748b);
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }
                .search-no-results {
                    text-align: center;
                    padding: 40px 20px;
                    color: var(--gray-500, #64748b);
                }
            </style>
        `;

        document.head.insertAdjacentHTML('beforeend', modalCSS);
        document.body.insertAdjacentHTML('beforeend', modalHTML);

        // Add search functionality
        const searchInput = document.getElementById('globalSearchInput');
        searchInput.addEventListener('input', debounce(handleGlobalSearch, 300));
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeGlobalSearch();
        });
    }

    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    function handleGlobalSearch(e) {
        const query = e.target.value.toLowerCase().trim();
        const quickLinks = document.getElementById('searchQuickLinks');
        const results = document.getElementById('searchResults');
        const resultsList = document.getElementById('searchResultsList');

        if (!query) {
            quickLinks.style.display = 'block';
            results.style.display = 'none';
            return;
        }

        quickLinks.style.display = 'none';
        results.style.display = 'block';

        // Comprehensive search data - all app content
        const searchItems = [
            // Main Sections
            { title: 'AI Companions', subtitle: 'Chat with virtual companions', icon: '💕', url: 'companion.html', keywords: 'ai companion chat girlfriend boyfriend virtual dating partner romance relationship' },
            { title: 'Community', subtitle: 'Connect with others', icon: '👥', url: 'community.html', keywords: 'community posts feed social friends members' },
            { title: 'Messages', subtitle: 'Your conversations', icon: '💬', url: 'messages.html', keywords: 'messages chat inbox dm direct conversation' },
            { title: 'Store', subtitle: 'Buy moments & upgrade', icon: '🛒', url: 'store.html', keywords: 'store buy moments credits subscription premium pro upgrade purchase payment' },
            { title: 'Settings', subtitle: 'Account & preferences', icon: '⚙️', url: 'settings.html', keywords: 'settings account profile preferences privacy notifications billing subscription' },
            { title: 'Notifications', subtitle: 'Your alerts & updates', icon: '🔔', url: 'notifications.html', keywords: 'notifications alerts updates activity' },

            // Learning & Courses
            { title: 'Classroom', subtitle: 'Courses & learning modules', icon: '📚', url: 'learning.html', keywords: 'classroom courses learning modules lessons education study class' },
            { title: 'Dating Fundamentals', subtitle: 'Core dating skills course', icon: '💝', url: 'learning.html#fundamentals', keywords: 'dating fundamentals basics course skills attraction confidence approach' },
            { title: 'Conversation Mastery', subtitle: 'Learn to talk to anyone', icon: '🗣️', url: 'learning.html#conversation', keywords: 'conversation mastery talk speaking communication skills flirting banter' },
            { title: 'Body Language', subtitle: 'Non-verbal communication', icon: '🧍', url: 'learning.html#bodylanguage', keywords: 'body language nonverbal signals posture eye contact gestures' },
            { title: 'Texting & Online Dating', subtitle: 'Digital communication', icon: '📱', url: 'learning.html#texting', keywords: 'texting online dating apps tinder bumble hinge messages opener' },
            { title: 'Building Confidence', subtitle: 'Inner game & mindset', icon: '💪', url: 'learning.html#confidence', keywords: 'confidence self esteem inner game mindset beliefs anxiety approach' },
            { title: 'First Dates', subtitle: 'Planning perfect dates', icon: '🌹', url: 'learning.html#firstdates', keywords: 'first date planning ideas venue restaurant activities' },
            { title: 'Relationship Skills', subtitle: 'Long-term success', icon: '💑', url: 'learning.html#relationship', keywords: 'relationship skills commitment long term partner communication trust' },

            // Progress & Stats
            { title: 'My Progress', subtitle: 'Track your journey', icon: '📊', url: 'progress.html', keywords: 'progress stats analytics tracking journey growth improvement' },
            { title: 'Achievements', subtitle: 'Badges & rewards', icon: '🏆', url: 'achievements.html', keywords: 'achievements badges rewards trophies milestones goals' },
            { title: 'Leaderboard', subtitle: 'Community rankings', icon: '🥇', url: 'leaderboard.html', keywords: 'leaderboard rankings top members competition' },
            { title: 'Goals', subtitle: 'Set & track goals', icon: '🎯', url: 'goals.html', keywords: 'goals targets objectives planning' },

            // Resources
            { title: 'Resources', subtitle: 'Guides & downloads', icon: '📁', url: 'resources.html', keywords: 'resources guides downloads ebooks pdfs templates' },
            { title: 'Downloads', subtitle: 'Downloadable content', icon: '⬇️', url: 'downloads.html', keywords: 'downloads files ebooks guides templates worksheets' },
            { title: 'Dating Tips', subtitle: 'Quick tips & advice', icon: '💡', url: 'resources.html#tips', keywords: 'tips advice tricks hacks dating quick' },

            // Practice & Tests
            { title: 'Practice', subtitle: 'Practice exercises', icon: '✏️', url: 'practice.html', keywords: 'practice exercises drills training roleplay' },
            { title: 'Speaking Practice', subtitle: 'Conversation practice', icon: '🎤', url: 'speaking.html', keywords: 'speaking practice conversation talk verbal communication' },
            { title: 'Tests', subtitle: 'Skill assessments', icon: '📝', url: 'tests.html', keywords: 'tests quizzes assessments evaluation skills' },

            // Social
            { title: 'Members', subtitle: 'Community members', icon: '👤', url: 'members.html', keywords: 'members users people profiles community' },
            { title: 'Study Groups', subtitle: 'Join study groups', icon: '👥', url: 'study-groups.html', keywords: 'study groups team collaboration accountability partners' },

            // Account
            { title: 'Profile', subtitle: 'Your profile', icon: '👤', url: 'profile.html', keywords: 'profile bio avatar picture settings' },
            { title: 'Billing', subtitle: 'Payment & subscription', icon: '💳', url: 'billing.html', keywords: 'billing payment subscription credit card invoice' },
            { title: 'Help & Support', subtitle: 'Get assistance', icon: '❓', url: 'help.html', keywords: 'help support faq questions contact assistance' },

            // Specific Lessons
            { title: 'How to Approach Women', subtitle: 'Lesson: Opening techniques', icon: '🚶', url: 'lessons/reading-1.html', keywords: 'approach women opening techniques cold approach daygame' },
            { title: 'Reading Body Language', subtitle: 'Lesson: Signs of interest', icon: '👀', url: 'lessons/reading-2.html', keywords: 'reading body language signs interest attracted signals' },
            { title: 'Active Listening', subtitle: 'Lesson: Connection skills', icon: '👂', url: 'lessons/listening-1.html', keywords: 'active listening connection empathy rapport understanding' },
            { title: 'Flirting Techniques', subtitle: 'Lesson: Playful interaction', icon: '😏', url: 'lessons/listening-2.html', keywords: 'flirting techniques teasing playful banter humor' },
            { title: 'Writing Great Texts', subtitle: 'Lesson: Messaging skills', icon: '✍️', url: 'lessons/writing-1.html', keywords: 'writing texts messaging opener replies conversation' },
            { title: 'Online Profile Tips', subtitle: 'Lesson: Dating app profiles', icon: '📸', url: 'lessons/writing-2.html', keywords: 'online profile dating app photos bio tinder bumble' },

            // Vocabulary/Concepts
            { title: 'Dating Vocabulary', subtitle: 'Key terms & concepts', icon: '📖', url: 'vocabulary.html', keywords: 'vocabulary terms concepts definitions glossary' },
            { title: 'Strategies', subtitle: 'Advanced techniques', icon: '🧠', url: 'strategies.html', keywords: 'strategies techniques advanced methods tactics' },

            // Calendar
            { title: 'Calendar', subtitle: 'Schedule & events', icon: '📅', url: 'calendar.html', keywords: 'calendar schedule events dates planning' },
        ];

        // Score-based search for better results
        const scored = searchItems.map(item => {
            let score = 0;
            const titleLower = item.title.toLowerCase();
            const subtitleLower = item.subtitle.toLowerCase();

            // Exact title match = highest score
            if (titleLower === query) score += 100;
            // Title starts with query
            else if (titleLower.startsWith(query)) score += 50;
            // Title contains query
            else if (titleLower.includes(query)) score += 30;

            // Subtitle matches
            if (subtitleLower.includes(query)) score += 20;

            // Keyword matches
            const keywords = item.keywords.split(' ');
            keywords.forEach(kw => {
                if (kw === query) score += 15;
                else if (kw.startsWith(query)) score += 10;
                else if (kw.includes(query)) score += 5;
            });

            return { ...item, score };
        }).filter(item => item.score > 0)
          .sort((a, b) => b.score - a.score)
          .slice(0, 10); // Top 10 results

        if (scored.length === 0) {
            resultsList.innerHTML = `
                <div class="search-no-results">
                    <div style="font-size: 40px; margin-bottom: 12px;">🔍</div>
                    <div style="font-weight: 600; margin-bottom: 4px;">No results for "${e.target.value}"</div>
                    <div style="font-size: 13px;">Try different keywords</div>
                </div>
            `;
        } else {
            resultsList.innerHTML = scored.map(item => `
                <a href="${item.url}" class="search-result-item">
                    <div class="search-result-icon">${item.icon}</div>
                    <div class="search-result-info">
                        <div class="search-result-title">${highlightMatch(item.title, query)}</div>
                        <div class="search-result-subtitle">${item.subtitle}</div>
                    </div>
                </a>
            `).join('');
        }
    }

    function highlightMatch(text, query) {
        const regex = new RegExp(`(${query})`, 'gi');
        return text.replace(regex, '<mark style="background: rgba(108, 99, 255, 0.2); color: inherit; padding: 0 2px; border-radius: 2px;">$1</mark>');
    }

    window.openMobileOptions = function() {
        // Check if page has its own options menu
        const optionsMenu = document.getElementById('optionsMenu');
        const optionsOverlay = document.getElementById('optionsOverlay');
        if (optionsMenu) {
            optionsMenu.classList.add('active');
            if (optionsOverlay) optionsOverlay.classList.add('active');
        } else {
            showToast('More options coming soon!');
        }
    };

    window.handleLogout = function() {
        if (confirm('Are you sure you want to sign out?')) {
            localStorage.removeItem('spectrumOnboarding');
            localStorage.removeItem('spectrum_user_profile');
            window.location.href = '/';
        }
    };

    // ========================================
    // TOUCH INTERACTIONS
    // ========================================

    function setupTouchInteractions() {
        // Haptic feedback on nav tap (if supported)
        document.querySelectorAll('.mobile-nav-item, .mobile-menu-item').forEach(item => {
            item.addEventListener('touchstart', function() {
                if (navigator.vibrate) {
                    navigator.vibrate(10);
                }
            });
        });

        // Swipe to open/close menu - DISABLED to prevent interference with scrolling
        // Only close menu on left swipe when menu is already open
        let touchStartX = 0;
        let touchStartY = 0;
        let touchEndX = 0;
        let touchEndY = 0;

        document.addEventListener('touchstart', e => {
            touchStartX = e.changedTouches[0].screenX;
            touchStartY = e.changedTouches[0].screenY;
        }, { passive: true });

        document.addEventListener('touchend', e => {
            touchEndX = e.changedTouches[0].screenX;
            touchEndY = e.changedTouches[0].screenY;
            handleSwipe();
        }, { passive: true });

        function handleSwipe() {
            const swipeThreshold = 80;
            const swipeDistanceX = touchEndX - touchStartX;
            const swipeDistanceY = Math.abs(touchEndY - touchStartY);

            // Only process if horizontal movement is greater than vertical (not scrolling)
            if (swipeDistanceY > Math.abs(swipeDistanceX)) {
                return; // This is a vertical scroll, ignore
            }

            // Left swipe when menu is open - close menu (this is the only swipe we handle)
            const menu = document.getElementById('mobileMenu');
            if (menu?.classList.contains('active') && swipeDistanceX < -swipeThreshold) {
                closeMobileMenu();
            }

            // NOTE: Opening menu via swipe is DISABLED - use hamburger button instead
            // This prevents accidental menu opens while scrolling
        }
    }

    // ========================================
    // TOAST NOTIFICATIONS
    // ========================================

    window.showToast = function(message, type = 'default') {
        let container = document.querySelector('.toast-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'toast-container';
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(-20px)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    };

    // ========================================
    // VIEWPORT HEIGHT FIX (iOS Safari)
    // ========================================

    function setViewportHeight() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }

    window.addEventListener('resize', setViewportHeight);
    setViewportHeight();

    // ========================================
    // INIT ON DOM READY
    // ========================================

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMobile);
    } else {
        initMobile();
    }

    // Re-init on resize (for testing)
    window.addEventListener('resize', () => {
        if (window.innerWidth <= 768) {
            initMobile();
        }
    });

})();
