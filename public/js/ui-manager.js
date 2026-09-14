// ========================================
// GESTION DE L'INTERFACE (ESM)
// ========================================

export class UIManager {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupLogoClick();
        this.setupTabs();
        this.updateTimestamp();
        this.preloadAssets();
        this.fetchServerInfo(); // Récupérer les infos serveur
    }
    
    setupLogoClick() {
        document.querySelectorAll('.logo-container').forEach((container) => {
            container.addEventListener('click', (e) => {
                e.preventDefault();
                const img = container.querySelector('.logo');
                if (img) {
                    window.open(img.src, '_blank');
                }
            });
        });
    }

    setupTabs() {
        const tabButtons = document.querySelectorAll('.tab-button');
        const tabPanels = document.querySelectorAll('.tab-panel');

        tabButtons.forEach((button) => {
            button.addEventListener('click', () => {
                const targetTab = button.dataset.tab;

                tabButtons.forEach((btn) => {
                    const isActive = btn.dataset.tab === targetTab;
                    btn.classList.toggle('active', isActive);
                    btn.setAttribute('aria-selected', String(isActive));
                });

                tabPanels.forEach((panel) => {
                    const isActive = panel.dataset.tab === targetTab;
                    panel.classList.toggle('active', isActive);
                    panel.hidden = !isActive;
                });
            });
        });
    }
    
    updateTimestamp() {
        const timestamp = document.getElementById('timestamp');
        if (timestamp) {
            // Date de fallback en cas d'échec de récupération serveur
            const fallbackDate = new Date('2025-09-08T12:00:00');
            timestamp.textContent = `Dernière mise à jour : ${fallbackDate.toLocaleString('fr-FR', {
                year: 'numeric',
                month: '2-digit', 
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit'
            })}`;
        }
    }

    async fetchServerInfo() {
      try {
        const response = await fetch('/api/server-info');
        if (response.ok) {
          const serverInfo = await response.json();
          console.log(`📊 Informations serveur récupérées:`, serverInfo);
          
          if (serverInfo.lastUpdate) {
            UIManager.setLastUpdateDate(serverInfo.lastUpdate);
            console.log(`✅ Date de mise à jour: ${serverInfo.lastUpdate}`);
          }
          else if (serverInfo.startTime) {
            // Utiliser l'heure de démarrage du serveur si pas d'info de build
            UIManager.setLastUpdateDate(serverInfo.startTime);
            console.log(`⏰ Utilisation heure démarrage serveur: ${serverInfo.startTime}`);
          }
        }
        else {
          console.warn(`⚠️ Réponse serveur non OK: ${response.status}`);
        }
      }
      catch (error) {
        console.log(`ℹ️ Infos serveur non disponibles, utilisation date fallback: ${error.message}`);
        // On garde la date de fallback déjà affichée
      }
    }

    // Méthode utilitaire pour mettre à jour facilement la date
    static setLastUpdateDate(dateString) {
        const timestamp = document.getElementById('timestamp');
        if (timestamp) {
            const lastUpdate = new Date(dateString);
            const formattedDate = lastUpdate.toLocaleString('fr-FR', {
                year: 'numeric',
                month: '2-digit', 
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit'
            });
            timestamp.textContent = `Dernière mise à jour : ${formattedDate}`;
            
            // Ajouter un attribut data pour faciliter les tests
            timestamp.setAttribute('data-last-update', dateString);
            console.log(`🕒 Date mise à jour affichée: ${formattedDate}`);
        }
    }
    
    preloadAssets() {
        // DNS prefetch pour les liens externes seulement
        const domains = ['//github.com', '//discord.gg'];
        domains.forEach(domain => {
            const link = document.createElement('link');
            link.rel = 'dns-prefetch';
            link.href = domain;
            document.head.appendChild(link);
        });
    }
}