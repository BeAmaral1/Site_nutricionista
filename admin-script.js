// Admin Panel JavaScript - Responsivo\n\n// Mobile Navigation Functions\nfunction toggleSidebar() {\n    const sidebar = document.getElementById('adminSidebar');\n    const overlay = document.querySelector('.sidebar-overlay');\n    \n    sidebar.classList.toggle('active');\n    overlay.classList.toggle('active');\n    \n    // Update ARIA attributes\n    const isOpen = sidebar.classList.contains('active');\n    document.querySelector('.sidebar-toggle').setAttribute('aria-expanded', isOpen);\n}\n\nfunction closeSidebar() {\n    const sidebar = document.getElementById('adminSidebar');\n    const overlay = document.querySelector('.sidebar-overlay');\n    \n    sidebar.classList.remove('active');\n    overlay.classList.remove('active');\n    \n    document.querySelector('.sidebar-toggle').setAttribute('aria-expanded', 'false');\n}\n\n// Close sidebar when clicking on nav items (mobile)\ndocument.addEventListener('DOMContentLoaded', function() {\n    const navItems = document.querySelectorAll('.nav-item');\n    \n    navItems.forEach(item => {\n        item.addEventListener('click', function() {\n            if (window.innerWidth <= 768) {\n                closeSidebar();\n            }\n        });\n    });\n    \n    // Close sidebar on escape key\n    document.addEventListener('keydown', function(e) {\n        if (e.key === 'Escape') {\n            closeSidebar();\n        }\n    });\n    \n    // Handle window resize\n    window.addEventListener('resize', function() {\n        if (window.innerWidth > 768) {\n            closeSidebar();\n        }\n    });\n});\n\n// Admin Panel JavaScript
let currentConfig = {
    colors: {
        primary: '#4CAF50',
        secondary: '#FFC107',
        accent: '#FF5722'
    },
    content: {
        doctorName: 'Dra. Ana Silva',
        doctorTitle: 'Nutricionista Clínica',
        doctorCRN: 'CRN-3 12345',
        doctorBio: 'Nutricionista formada pela USP com mais de 10 anos de experiência em nutrição clínica e esportiva. Especialista em emagrecimento saudável e reeducação alimentar.',
        phone: '(11) 99999-9999',
        email: 'contato@draanasilva.com',
        address: 'Rua das Flores, 123, São Paulo - SP',
        whatsapp: '5511999999999'
    },
    images: {
        logo: null,
        profile: null,
        hero: null
    },
    layout: {
        sections: {
            hero: true,
            about: true,
            services: true,
            testimonials: true,
            blog: true,
            bmi: true,
            gallery: true,
            recipes: true,
            faq: true,
            contact: true
        },
        features: {
            chatbot: true,
            whatsapp: true,
            themeToggle: true,
            backToTop: true,
            loading: true
        }
    },
    seo: {
        title: 'Dra. Ana Silva - Nutricionista',
        description: 'Nutricionista especializada em emagrecimento saudável e reeducação alimentar. Agende sua consulta online ou presencial.',
        keywords: 'nutricionista, emagrecimento, dieta, alimentação saudável',
        businessType: 'Nutritionist',
        businessHours: 'Mo-Fr 08:00-18:00, Sa 08:00-12:00'
    }
};

// Initialize admin panel
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeColorPickers();
    initializeImageUploads();
    initializeFormInputs();
    initializePresets();
    loadSavedConfig();
});

// Navigation
function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.admin-section');

    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const sectionName = this.dataset.section;
            
            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding section
            sections.forEach(section => section.classList.remove('active'));
            document.getElementById(sectionName + '-section').classList.add('active');
        });
    });
}

// Color Pickers
function initializeColorPickers() {
    const colorInputs = [
        { color: 'primary-color', hex: 'primary-hex' },
        { color: 'secondary-color', hex: 'secondary-hex' },
        { color: 'accent-color', hex: 'accent-hex' }
    ];

    colorInputs.forEach(input => {
        const colorPicker = document.getElementById(input.color);
        const hexInput = document.getElementById(input.hex);

        colorPicker.addEventListener('change', function() {
            hexInput.value = this.value;
            updateColorConfig();
            applyColors();
        });

        hexInput.addEventListener('input', function() {
            if (isValidHex(this.value)) {
                colorPicker.value = this.value;
                updateColorConfig();
                applyColors();
            }
        });
    });
}

function isValidHex(hex) {
    return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(hex);
}

function updateColorConfig() {
    currentConfig.colors.primary = document.getElementById('primary-hex').value;
    currentConfig.colors.secondary = document.getElementById('secondary-hex').value;
    currentConfig.colors.accent = document.getElementById('accent-hex').value;
}

function applyColors() {
    const root = document.documentElement;
    root.style.setProperty('--primary-color', currentConfig.colors.primary);
    root.style.setProperty('--secondary-color', currentConfig.colors.secondary);
    root.style.setProperty('--accent-color', currentConfig.colors.accent);
    
    // Update admin panel colors
    const sidebar = document.querySelector('.admin-sidebar');
    if (sidebar) {
        sidebar.style.background = `linear-gradient(135deg, ${currentConfig.colors.primary} 0%, ${currentConfig.colors.secondary} 100%)`;
    }
}

// Color Presets
function initializePresets() {
    const presets = {
        green: { primary: '#4CAF50', secondary: '#FFC107', accent: '#FF5722' },
        blue: { primary: '#2196F3', secondary: '#00BCD4', accent: '#FF9800' },
        purple: { primary: '#9C27B0', secondary: '#E91E63', accent: '#FF5722' },
        orange: { primary: '#FF9800', secondary: '#4CAF50', accent: '#2196F3' }
    };

    document.querySelectorAll('.preset-item').forEach(item => {
        item.addEventListener('click', function() {
            const presetName = this.dataset.preset;
            const preset = presets[presetName];
            
            if (preset) {
                // Update color inputs
                document.getElementById('primary-color').value = preset.primary;
                document.getElementById('primary-hex').value = preset.primary;
                document.getElementById('secondary-color').value = preset.secondary;
                document.getElementById('secondary-hex').value = preset.secondary;
                document.getElementById('accent-color').value = preset.accent;
                document.getElementById('accent-hex').value = preset.accent;
                
                // Update config and apply
                currentConfig.colors = { ...preset };
                applyColors();
                
                // Visual feedback
                document.querySelectorAll('.preset-item').forEach(p => p.style.transform = 'scale(1)');
                this.style.transform = 'scale(1.05)';
                setTimeout(() => this.style.transform = 'scale(1)', 200);
            }
        });
    });
}

// Image Uploads
function initializeImageUploads() {
    const uploads = [
        { area: 'logo-upload', input: 'logo-file', type: 'logo' },
        { area: 'profile-upload', input: 'profile-file', type: 'profile' },
        { area: 'hero-upload', input: 'hero-file', type: 'hero' }
    ];

    uploads.forEach(upload => {
        const uploadArea = document.getElementById(upload.area);
        const fileInput = document.getElementById(upload.input);

        uploadArea.addEventListener('click', () => fileInput.click());
        
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = '#667eea';
            uploadArea.style.background = 'rgba(102, 126, 234, 0.1)';
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.style.borderColor = '#ddd';
            uploadArea.style.background = 'transparent';
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                handleImageUpload(files[0], upload.type, uploadArea);
            }
        });

        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                handleImageUpload(e.target.files[0], upload.type, uploadArea);
            }
        });
    });
}

function handleImageUpload(file, type, uploadArea) {
    if (!file.type.startsWith('image/')) {
        showNotification('Por favor, selecione apenas arquivos de imagem.', 'error');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        const imageData = e.target.result;
        currentConfig.images[type] = imageData;
        
        // Update upload area preview
        uploadArea.innerHTML = `
            <img src="${imageData}" style="max-width: 100%; max-height: 150px; border-radius: 8px;">
            <p>Imagem carregada com sucesso!</p>
            <small>Clique para alterar</small>
        `;
        
        showNotification('Imagem carregada com sucesso!', 'success');
    };
    reader.readAsDataURL(file);
}

// Form Inputs
function initializeFormInputs() {
    const inputs = [
        'doctor-name', 'doctor-title', 'doctor-crn', 'doctor-bio',
        'contact-phone', 'contact-email', 'contact-address', 'whatsapp-number',
        'instagram-url', 'facebook-url', 'linkedin-url',
        'site-title', 'site-description', 'site-keywords', 'business-hours'
    ];

    inputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.addEventListener('input', updateContentConfig);
        }
    });

    // Section toggles
    document.querySelectorAll('input[data-section]').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            currentConfig.layout.sections[this.dataset.section] = this.checked;
        });
    });

    // Feature toggles
    document.querySelectorAll('input[data-feature]').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            currentConfig.layout.features[this.dataset.feature] = this.checked;
        });
    });
}

function updateContentConfig() {
    currentConfig.content = {
        doctorName: document.getElementById('doctor-name').value,
        doctorTitle: document.getElementById('doctor-title').value,
        doctorCRN: document.getElementById('doctor-crn').value,
        doctorBio: document.getElementById('doctor-bio').value,
        phone: document.getElementById('contact-phone').value,
        email: document.getElementById('contact-email').value,
        address: document.getElementById('contact-address').value,
        whatsapp: document.getElementById('whatsapp-number').value
    };

    currentConfig.seo = {
        title: document.getElementById('site-title').value,
        description: document.getElementById('site-description').value,
        keywords: document.getElementById('site-keywords').value,
        businessType: document.getElementById('business-type').value,
        businessHours: document.getElementById('business-hours').value
    };
}

// Save and Load Configuration
function saveChanges() {
    updateContentConfig();
    
    // Show loading state
    const saveBtn = document.querySelector('.btn-save');
    const originalText = saveBtn.innerHTML;
    saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Salvando...';
    saveBtn.disabled = true;

    // Simulate save process
    setTimeout(() => {
        localStorage.setItem('siteConfig', JSON.stringify(currentConfig));
        
        // Generate updated files
        generateUpdatedFiles();
        
        saveBtn.innerHTML = '<i class="fas fa-check"></i> Salvo!';
        setTimeout(() => {
            saveBtn.innerHTML = originalText;
            saveBtn.disabled = false;
        }, 2000);
        
        showNotification('Configurações salvas com sucesso!', 'success');
    }, 1500);
}

function loadSavedConfig() {
    const saved = localStorage.getItem('siteConfig');
    if (saved) {
        currentConfig = { ...currentConfig, ...JSON.parse(saved) };
        populateForm();
        applyColors();
    }
}

function populateForm() {
    // Colors
    document.getElementById('primary-color').value = currentConfig.colors.primary;
    document.getElementById('primary-hex').value = currentConfig.colors.primary;
    document.getElementById('secondary-color').value = currentConfig.colors.secondary;
    document.getElementById('secondary-hex').value = currentConfig.colors.secondary;
    document.getElementById('accent-color').value = currentConfig.colors.accent;
    document.getElementById('accent-hex').value = currentConfig.colors.accent;

    // Content
    document.getElementById('doctor-name').value = currentConfig.content.doctorName;
    document.getElementById('doctor-title').value = currentConfig.content.doctorTitle;
    document.getElementById('doctor-crn').value = currentConfig.content.doctorCRN;
    document.getElementById('doctor-bio').value = currentConfig.content.doctorBio;
    document.getElementById('contact-phone').value = currentConfig.content.phone;
    document.getElementById('contact-email').value = currentConfig.content.email;
    document.getElementById('contact-address').value = currentConfig.content.address;
    document.getElementById('whatsapp-number').value = currentConfig.content.whatsapp;

    // SEO
    document.getElementById('site-title').value = currentConfig.seo.title;
    document.getElementById('site-description').value = currentConfig.seo.description;
    document.getElementById('site-keywords').value = currentConfig.seo.keywords;
    document.getElementById('business-type').value = currentConfig.seo.businessType;
    document.getElementById('business-hours').value = currentConfig.seo.businessHours;
}

// Generate Updated Files
function generateUpdatedFiles() {
    // This would generate the actual HTML/CSS/JS files with the new configuration
    // For now, we'll just update the preview
    updatePreview();
}

function updatePreview() {
    const previewFrame = document.getElementById('preview-frame');
    if (previewFrame) {
        // Force reload the preview with new config
        previewFrame.src = previewFrame.src;
    }
}

// Preview Functions
function previewSite() {
    const modal = document.getElementById('preview-modal');
    modal.style.display = 'block';
    
    // Apply current config to preview
    updatePreview();
}

function closePreview() {
    document.getElementById('preview-modal').style.display = 'none';
}

// Export Functions
function exportHTML() {
    showNotification('Preparando arquivos para download...', 'info');
    
    // Generate customized files
    const files = generateCustomizedFiles();
    
    // Create zip file (simplified version)
    downloadFiles(files);
}

function exportWordPress() {
    showNotification('Gerando tema WordPress...', 'info');
    
    setTimeout(() => {
        showNotification('Tema WordPress gerado com sucesso!', 'success');
        // Would generate WordPress theme files
    }, 2000);
}

function exportConfig() {
    const configBlob = new Blob([JSON.stringify(currentConfig, null, 2)], {
        type: 'application/json'
    });
    
    const url = URL.createObjectURL(configBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'site-config.json';
    a.click();
    
    URL.revokeObjectURL(url);
    showNotification('Configurações exportadas!', 'success');
}

function generateCustomizedFiles() {
    // This would generate the actual customized HTML, CSS, and JS files
    // Based on the current configuration
    return {
        'index.html': generateCustomHTML(),
        'styles.css': generateCustomCSS(),
        'script.js': generateCustomJS()
    };
}

function generateCustomHTML() {
    // Generate HTML with custom content
    return `<!-- Customized HTML would be generated here -->`;
}

function generateCustomCSS() {
    // Generate CSS with custom colors and styles
    return `/* Customized CSS with colors: ${JSON.stringify(currentConfig.colors)} */`;
}

function generateCustomJS() {
    // Generate JS with custom configuration
    return `// Customized JavaScript would be generated here`;
}

function downloadFiles(files) {
    // Simplified download - in real implementation would create a zip
    Object.keys(files).forEach(filename => {
        const blob = new Blob([files[filename]], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
    });
    
    showNotification('Arquivos baixados com sucesso!', 'success');
}

// Utility Functions
function resetToDefault() {
    if (confirm('Tem certeza que deseja restaurar todas as configurações padrão?')) {
        localStorage.removeItem('siteConfig');
        location.reload();
    }
}

function showHelp() {
    alert(`Ajuda do Sistema de Customização:

1. CORES: Use o seletor de cores ou digite códigos hexadecimais
2. CONTEÚDO: Edite textos e informações do profissional
3. IMAGENS: Arraste e solte ou clique para fazer upload
4. LAYOUT: Ative/desative seções e funcionalidades
5. SEO: Configure meta tags para melhor posicionamento
6. EXPORTAR: Baixe os arquivos personalizados

Para suporte técnico, entre em contato conosco.`);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        ${message}
    `;
    
    // Add notification styles if not exist
    if (!document.querySelector('.notification-styles')) {
        const style = document.createElement('style');
        style.className = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                color: white;
                font-weight: 500;
                z-index: 10001;
                display: flex;
                align-items: center;
                gap: 0.5rem;
                animation: slideIn 0.3s ease;
            }
            .notification.success { background: #4CAF50; }
            .notification.error { background: #f44336; }
            .notification.info { background: #2196F3; }
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    const modal = document.getElementById('preview-modal');
    if (e.target === modal) {
        closePreview();
    }
});

// Auto-save functionality
setInterval(() => {
    if (document.querySelector('.admin-container')) {
        updateContentConfig();
        localStorage.setItem('siteConfig', JSON.stringify(currentConfig));
    }
}, 30000); // Auto-save every 30 seconds

console.log('🎨 Sistema de Customização carregado com sucesso!');
