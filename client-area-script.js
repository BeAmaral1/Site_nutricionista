// Client Area JavaScript - Enhanced Dashboard
class ClientAreaManager {
    constructor() {
        this.currentUser = null;
        this.charts = {};
        this.waterIntake = 6; // glasses consumed
        this.dailyWaterGoal = 10;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.checkAuthStatus();
        this.initializeTheme();
        this.initializeProgressCircles();
    }
    
    setupEventListeners() {
        // Auth forms
        document.getElementById('loginForm').addEventListener('submit', (e) => this.handleLogin(e));
        document.getElementById('registerForm').addEventListener('submit', (e) => this.handleRegister(e));
        document.getElementById('forgotForm').addEventListener('submit', (e) => this.handleForgotPassword(e));
        
        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => this.toggleTheme());
    }
    
    checkAuthStatus() {
        const savedUser = localStorage.getItem('currentClientUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.showDashboard();
        }
    }
    
    initializeTheme() {
        const savedTheme = localStorage.getItem('clientTheme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        this.updateThemeIcon(savedTheme);
    }
    
    initializeProgressCircles() {
        // Initialize progress circles with CSS custom properties
        const circles = document.querySelectorAll('.progress-circle');
        circles.forEach(circle => {
            const progress = circle.dataset.progress || 0;
            circle.style.setProperty('--progress', progress);
        });
    }
    
    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('clientTheme', newTheme);
        this.updateThemeIcon(newTheme);
    }
    
    updateThemeIcon(theme) {
        const icon = document.querySelector('#themeToggle i');
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
    
    handleLogin(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const email = formData.get('email');
        const password = formData.get('password');
        
        // Demo login
        if (email === 'cliente@demo.com' && password === 'demo123') {
            this.currentUser = {
                id: 1,
                name: 'Maria Silva',
                email: 'cliente@demo.com',
                phone: '(11) 99999-9999',
                birthDate: '1990-05-15',
                height: 165,
                weight: 68.5,
                createdAt: new Date().toISOString()
            };
            
            localStorage.setItem('currentClientUser', JSON.stringify(this.currentUser));
            this.showDashboard();
            this.showNotification('Login realizado com sucesso!', 'success');
        } else {
            this.showNotification('Email ou senha incorretos', 'error');
        }
    }
    
    handleRegister(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        
        if (formData.get('password') !== formData.get('confirmPassword')) {
            this.showNotification('Senhas não coincidem', 'error');
            return;
        }
        
        const newUser = {
            id: Date.now(),
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            birthDate: formData.get('birthDate'),
            createdAt: new Date().toISOString()
        };
        
        // Save to clients list
        const clients = JSON.parse(localStorage.getItem('clients') || '[]');
        clients.push(newUser);
        localStorage.setItem('clients', JSON.stringify(clients));
        
        this.currentUser = newUser;
        localStorage.setItem('currentClientUser', JSON.stringify(this.currentUser));
        
        this.showDashboard();
        this.showNotification('Conta criada com sucesso!', 'success');
    }
    
    handleForgotPassword(e) {
        e.preventDefault();
        const email = new FormData(e.target).get('email');
        this.showNotification(`Instruções enviadas para ${email}`, 'info');
    }
    
    handleProfileUpdate(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        
        this.currentUser = {
            ...this.currentUser,
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            birthDate: formData.get('birthDate'),
            height: parseFloat(formData.get('height')),
            weight: parseFloat(formData.get('weight'))
        };
        
        localStorage.setItem('currentClientUser', JSON.stringify(this.currentUser));
        this.showNotification('Perfil atualizado com sucesso!', 'success');
        this.loadDashboardData();
    }
    
    showDashboard() {
        document.getElementById('loginSection').style.display = 'none';
        document.getElementById('clientDashboard').style.display = 'block';
        
        document.getElementById('clientName').textContent = this.currentUser.name;
        this.loadDashboardData();
        this.loadProfileData();
        this.initializeCharts();
    }
    
    loadDashboardData() {
        // Load stats
        const appointments = this.getUserAppointments();
        const plans = this.getUserNutritionPlans();
        
        document.getElementById('totalConsultations').textContent = appointments.length;
        document.getElementById('activePlans').textContent = plans.filter(p => p.status === 'ativo').length;
        document.getElementById('achievedGoals').textContent = Math.floor(Math.random() * 5) + 1;
        
        if (this.currentUser.weight) {
            document.getElementById('weightProgress').textContent = `${this.currentUser.weight}kg`;
        }
        
        this.loadAppointmentsList();
        this.loadNutritionPlan();
    }
    
    loadProfileData() {
        if (this.currentUser) {
            document.getElementById('profileName').value = this.currentUser.name || '';
            document.getElementById('profileEmail').value = this.currentUser.email || '';
            document.getElementById('profilePhone').value = this.currentUser.phone || '';
            document.getElementById('profileBirthDate').value = this.currentUser.birthDate || '';
            document.getElementById('profileHeight').value = this.currentUser.height || '';
            document.getElementById('profileWeight').value = this.currentUser.weight || '';
        }
    }
    
    getUserAppointments() {
        const allAppointments = JSON.parse(localStorage.getItem('appointments') || '[]');
        return allAppointments.filter(apt => apt.email === this.currentUser.email);
    }
    
    getUserNutritionPlans() {
        const allPlans = JSON.parse(localStorage.getItem('nutritionPlans') || '[]');
        return allPlans.filter(plan => plan.patientEmail === this.currentUser.email);
    }
    
    loadAppointmentsList() {
        const appointments = this.getUserAppointments();
        const container = document.getElementById('appointmentsList');
        
        if (appointments.length === 0) {
            container.innerHTML = '<p>Nenhuma consulta encontrada.</p>';
            return;
        }
        
        container.innerHTML = appointments.map(apt => `
            <div class="appointment-item">
                <div class="appointment-info">
                    <h4>${apt.service}</h4>
                    <p><i class="fas fa-calendar"></i> ${apt.date} às ${apt.time}</p>
                    <p><i class="fas fa-info-circle"></i> Status: ${apt.status}</p>
                </div>
                <div class="appointment-actions">
                    <span class="price">R$ ${apt.price}</span>
                </div>
            </div>
        `).join('');
    }
    
    loadNutritionPlan() {
        const plans = this.getUserNutritionPlans();
        const container = document.getElementById('nutritionPlan');
        
        if (plans.length === 0) {
            container.innerHTML = '<div class="plan-card"><h4>Nenhum plano ativo</h4><p>Agende uma consulta para receber seu plano personalizado.</p></div>';
            return;
        }
        
        const activePlan = plans.find(p => p.status === 'ativo') || plans[0];
        container.innerHTML = `
            <div class="plan-card">
                <h4>${activePlan.title}</h4>
                <p><strong>Objetivo:</strong> ${activePlan.goal}</p>
                <p><strong>Duração:</strong> ${activePlan.duration}</p>
                <p><strong>Observações:</strong> ${activePlan.observations}</p>
            </div>
        `;
    }
    
    initializeCharts() {
        // Progress Chart
        const progressCtx = document.getElementById('progressChart');
        if (progressCtx) {
            this.charts.progress = new Chart(progressCtx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
                    datasets: [{
                        label: 'Peso (kg)',
                        data: [70, 69.5, 69, 68.8, 68.5, 68.2],
                        borderColor: '#4CAF50',
                        backgroundColor: 'rgba(76, 175, 80, 0.1)',
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            });
        }
        
        // Weight Chart
        const weightCtx = document.getElementById('weightChart');
        if (weightCtx) {
            this.charts.weight = new Chart(weightCtx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
                    datasets: [{
                        label: 'Peso (kg)',
                        data: [70, 69.5, 69, 68.8, 68.5, 68.2],
                        borderColor: '#4CAF50',
                        backgroundColor: 'rgba(76, 175, 80, 0.1)',
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            });
        }
        
        // BMI Chart
        const bmiCtx = document.getElementById('bmiChart');
        if (bmiCtx) {
            this.charts.bmi = new Chart(bmiCtx, {
                type: 'line',
                data: {
                    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
                    datasets: [{
                        label: 'IMC',
                        data: [25.7, 25.4, 25.1, 24.9, 24.7, 24.5],
                        borderColor: '#FF6B35',
                        backgroundColor: 'rgba(255, 107, 53, 0.1)',
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            });
        }
    }
    
    logout() {
        localStorage.removeItem('currentClientUser');
        this.currentUser = null;
        document.getElementById('loginSection').style.display = 'block';
        document.getElementById('clientDashboard').style.display = 'none';
        this.showNotification('Logout realizado com sucesso!', 'info');
    }
    
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <span>${message}</span>
                <button onclick="this.parentElement.parentElement.remove()">&times;</button>
            </div>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#d4edda' : type === 'error' ? '#f8d7da' : '#d1ecf1'};
            color: ${type === 'success' ? '#155724' : type === 'error' ? '#721c24' : '#0c5460'};
            padding: 1rem;
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            z-index: 10000;
            animation: slideInRight 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }
}

// Global functions
function switchTab(tab) {
    document.querySelectorAll('.auth-form').forEach(form => {
        form.classList.remove('active');
    });
    document.querySelectorAll('.auth-tabs .tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    document.getElementById(`${tab}Form`).classList.add('active');
    event.target.classList.add('active');
}

function switchDashboardTab(tab) {
    document.querySelectorAll('.tab-pane').forEach(pane => {
        pane.classList.remove('active');
    });
    document.querySelectorAll('.dashboard-tabs .tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    document.getElementById(`${tab}Tab`).classList.add('active');
    event.target.classList.add('active');
    
    clientAreaManager.currentTab = tab;
}

function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.parentElement.querySelector('.password-toggle i');
    
    if (input.type === 'password') {
        input.type = 'text';
        button.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        button.className = 'fas fa-eye';
    }
}

function fillDemoLogin() {
    document.getElementById('loginEmail').value = 'cliente@demo.com';
    document.getElementById('loginPassword').value = 'demo123';
}

function scheduleAppointment() {
    document.getElementById('appointmentModal').style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function logout() {
    clientAreaManager.logout();
}

function changePassword() {
    clientAreaManager.showNotification('Funcionalidade em desenvolvimento', 'info');
}

function showTerms() {
    clientAreaManager.showNotification('Termos de uso em desenvolvimento', 'info');
}

function showPrivacy() {
    clientAreaManager.showNotification('Política de privacidade em desenvolvimento', 'info');
}

// New Dashboard Functions
function scheduleAppointment() {
    showNotification('Redirecionando para agendamento...', 'info');
    setTimeout(() => {
        window.open('index.html#contato', '_blank');
    }, 1000);
}

function logMeal() {
    showNotification('Funcionalidade de registro de refeição em desenvolvimento', 'info');
}

function logWeight() {
    const weight = prompt('Digite seu peso atual (kg):');
    if (weight && !isNaN(weight)) {
        showNotification(`Peso registrado: ${weight}kg`, 'success');
        // Here you would typically save to a database
        updateWeightProgress(weight);
    }
}

function viewPlan() {
    showNotification('Visualizando plano nutricional...', 'info');
}

function toggleNotifications() {
    showNotification('Central de notificações em desenvolvimento', 'info');
}

function markMealComplete(button) {
    const mealItem = button.closest('.meal-item');
    mealItem.classList.add('completed');
    button.innerHTML = '<i class="fas fa-check-circle"></i>';
    button.disabled = true;
    showNotification('Refeição marcada como concluída!', 'success');
}

function toggleGlass(glass) {
    glass.classList.toggle('filled');
    updateWaterLevel();
}

function updateWaterLevel() {
    const filledGlasses = document.querySelectorAll('.glass.filled').length;
    const waterLevel = document.querySelector('.water-level');
    const percentage = (filledGlasses / 10) * 100;
    waterLevel.style.height = `${percentage}%`;
    
    const waterInfo = document.querySelector('.water-info h4');
    waterInfo.textContent = `${(filledGlasses * 0.25).toFixed(1)}L de 2.5L`;
}

function updateProgressPeriod(period) {
    showNotification(`Atualizando dados para: ${period}`, 'info');
    // Here you would update the chart data based on the selected period
}

function joinConsultation() {
    showNotification('Iniciando consulta online...', 'info');
    setTimeout(() => {
        window.open('https://meet.google.com/new', '_blank');
    }, 1000);
}

function rescheduleAppointment() {
    showNotification('Redirecionando para reagendamento...', 'info');
    setTimeout(() => {
        window.open('index.html#contato', '_blank');
    }, 1000);
}

function updateWeightProgress(newWeight) {
    // Update the progress display
    const weightProgress = document.getElementById('weightProgress');
    if (weightProgress) {
        weightProgress.textContent = `${newWeight}kg`;
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Remove notification
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Initialize the client area manager
const clientAreaManager = new ClientAreaManager();

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize progress circles
    const circles = document.querySelectorAll('.progress-circle');
    circles.forEach(circle => {
        const progress = circle.dataset.progress || 0;
        circle.style.setProperty('--progress', progress);
    });
    
    // Initialize water level
    updateWaterLevel();
    
    // Initialize charts if Chart.js is available
    if (typeof Chart !== 'undefined') {
        initializeCharts();
    }
});

function initializeCharts() {
    // Progress Chart
    const progressCtx = document.getElementById('progressChart');
    if (progressCtx) {
        new Chart(progressCtx, {
            type: 'line',
            data: {
                labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
                datasets: [{
                    label: 'Peso (kg)',
                    data: [70.5, 69.8, 68.9, 67.2],
                    borderColor: '#4CAF50',
                    backgroundColor: 'rgba(76, 175, 80, 0.1)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 65,
                        max: 72
                    }
                }
            }
        });
    }
}

// Close modals when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
};

console.log('🔐 Sistema de Área do Cliente inicializado!');
