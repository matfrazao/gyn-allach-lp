/**
 * Gyn-Allach Shared Components Manager
 * Handles Sidebar injection and Modal logic across all pages.
 */

const ModalManager = {
    open(id) {
        this.closeAll();
        const modal = document.getElementById(id);
        if (modal) {
            modal.classList.add('open');
            document.body.style.overflow = 'hidden';
        }
    },
    closeAll() {
        document.querySelectorAll('.vita-overlay').forEach(modal => {
            modal.classList.remove('open');
        });
        document.body.style.overflow = '';
    }
};

const SharedComponents = {
    init() {
        this.injectHTML();
        this.initSidebar();
        this.initGlobalListeners();
    },

    injectHTML() {
        const sidebarHTML = `
            <div class="sidebar-wrapper">
                <button class="sidebar-toggle" id="sidebarToggle" aria-label="Info Menu">
                    <span class="material-symbols-outlined" style="color:white">info</span>
                </button>
                <aside class="sidebar-panel">
                    <div class="sidebar-content">
                        <div class="info-section">
                            <p class="info-text">Eversbuschstraße 129 a<br>80999 München</p>
                            <br>
                            <p class="info-text"><strong>Tel:</strong> 089 / 812 26 26</p>
                            <p class="info-text"><strong>Fax:</strong> 089 / 89 22 40 91</p>
                        </div>
                        <div class="info-section">
                            <a href="mailto:info@gyn-allach.de" class="info-link">E-Mail schreiben</a>
                        </div>
                        <div>
                            <p class="info-title"><strong>Sprechzeiten:</strong></p>
                            <div class="info-text"><strong>Mo, Di, Do ·</strong> 09–13 & 15–19 Uhr</div>
                            <div class="info-text"><strong>Mittwoch ·</strong> 08–14 Uhr</div>
                            <div class="info-text"><strong>Freitag ·</strong> 09–13 Uhr</div>
                            <div class="info-text"><strong>Samstag ·</strong> 1× monatlich n. V.</div>
                            <p class="info-title" style="margin-top:15px"><strong>Privatsprechstunde</strong></p>
                            <p class="info-text">089 / 812 83 23</p>
                            <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 20px;">
                                <button class="btn-primary" style="border-radius: 12px; font-size: 0.8rem; padding: 10px; justify-content: center;" onclick="ModalManager.open('jobsModal')">Wir stellen ein!</button>
                                <button class="btn-outline" style="background:white; border-radius: 12px; font-size: 0.8rem; padding: 10px; justify-content: center;" onclick="ModalManager.open('impressumModal')">Impressum</button>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>

            <!-- Global Modals -->
            <div class="vita-overlay" id="impressumModal">
                <div class="vita-panel">
                    <div class="vita-header">
                        <div><h2>Impressum</h2><p>Pflichtangaben nach § 5 TMG</p></div>
                        <button class="vita-close" onclick="ModalManager.closeAll()">✕</button>
                    </div>
                    <div class="vita-body">
                        <div class="vita-col">
                            <h4>Praxis</h4>
                            <div class="vita-text"><strong>Gynäkologische Gemeinschaftspraxis</strong><br>Dr. Christine Kern & Iris Heinzmann<br>Eversbuschstraße 129a · 80999 München</div>
                        </div>
                        <div class="vita-col">
                            <h4>Kontakt</h4>
                            <div class="vita-text">Tel: 089 / 812 26 26<br>E-Mail: info@gyn-allach.de</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="vita-overlay" id="jobsModal">
                <div class="vita-panel">
                    <div class="vita-header">
                        <div><h2>Stellenangebote</h2><p>Werden Sie Teil unseres Teams!</p></div>
                        <button class="vita-close" onclick="ModalManager.closeAll()">✕</button>
                    </div>
                    <div class="vita-body">
                        <div class="vita-col">
                            <h4>MFA gesucht</h4>
                            <div class="vita-text">Wir suchen eine MFA (m/w/d) in Voll- oder Teilzeit. Bewerben Sie sich per E-Mail an info@gyn-allach.de.</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', sidebarHTML);
    },

    initSidebar() {
        const wrapper = document.querySelector('.sidebar-wrapper');
        const toggleBtn = document.getElementById('sidebarToggle');
        const hamburger = document.getElementById('hamburger');

        // Garantir posicionamento abaixo do header (70px + margem)
        const headerHeight = document.getElementById('navbar')?.offsetHeight || 70;
        wrapper.style.top = `${headerHeight + 15}px`;
        wrapper.style.transform = 'none';

        // Responsive default state: fechado em telas pequenas para respeitar o hamburger
        if (window.innerWidth > 1200) {
            wrapper.classList.add('is-open');
        } else {
            wrapper.classList.add('is-closed');
        }

        toggleBtn.addEventListener('click', () => {
            wrapper.classList.toggle('is-open');
            wrapper.classList.toggle('is-closed');
        });

        // Fecha o menu lateral de info ao interagir com o menu hambúrguer da navbar
        if (hamburger) {
            hamburger.addEventListener('click', () => {
                wrapper.classList.remove('is-open');
                wrapper.classList.add('is-closed');
            });
        }
    },

    initGlobalListeners() {
        window.addEventListener('click', e => {
            if (e.target.classList.contains('vita-overlay')) ModalManager.closeAll();
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') ModalManager.closeAll();
        });
    }
};

// Iniciar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => SharedComponents.init());