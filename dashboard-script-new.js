// Dashboard JavaScript - Completo e Responsivo

// Mobile Navigation Functions
function toggleSidebar() {
    const sidebar = document.getElementById('dashboardSidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
    
    // Update ARIA attributes
    const isOpen = sidebar.classList.contains('active');
    document.querySelector('.sidebar-toggle').setAttribute('aria-expanded', isOpen);
}

function closeSidebar() {
    const sidebar = document.getElementById('dashboardSidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
    
    document.querySelector('.sidebar-toggle').setAttribute('aria-expanded', 'false');
}

// Dashboard initialization
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
});

function initializeDashboard() {
    initializeNavigation();
    initializeSearch();
    initializeCalendar();
    loadDashboardData();
    
    // Close sidebar on nav item click (mobile)
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                closeSidebar();
            }
        });
    });
    
    // Close sidebar on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeSidebar();
            closeModal();
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            closeSidebar();
        }
    });
}

// Navigation Functions
function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const section = this.dataset.section;
            showSection(section);
            
            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.dashboard-section');
    sections.forEach(section => section.classList.remove('active'));
    
    // Show target section
    const targetSection = document.getElementById(sectionName + '-section');
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Update page title
    const titles = {
        'overview': 'Visão Geral',
        'patients': 'Pacientes',
        'appointments': 'Agendamentos',
        'nutrition': 'Planos Nutricionais',
        'analytics': 'Relatórios',
        'finance': 'Financeiro',
        'messages': 'Mensagens',
        'settings': 'Configurações'
    };
    
    document.getElementById('page-title').textContent = titles[sectionName] || 'Dashboard';
}

// Search Functions
function initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            performSearch(query);
        });
    }
}

function performSearch(query) {
    // Simple search implementation
    const tableRows = document.querySelectorAll('.patients-table tbody tr');
    tableRows.forEach(row => {
        const text = row.textContent.toLowerCase();
        if (text.includes(query)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// Calendar Functions
function initializeCalendar() {
    generateCalendar();
}

function generateCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    if (!calendarGrid) return;
    
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    
    // Simple calendar generation
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    
    let calendarHTML = '';
    
    // Add day headers
    const dayHeaders = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    dayHeaders.forEach(day => {
        calendarHTML += `<div class="calendar-day-header">${day}</div>`;
    });
    
    // Add empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
        calendarHTML += '<div class="calendar-day empty"></div>';
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const isToday = day === today.getDate() && currentMonth === today.getMonth();
        const hasAppointment = Math.random() > 0.7; // Random appointments for demo
        
        calendarHTML += `
            <div class="calendar-day ${isToday ? 'today' : ''} ${hasAppointment ? 'has-appointment' : ''}">
                ${day}
                ${hasAppointment ? '<div class="appointment-dot"></div>' : ''}
            </div>
        `;
    }
    
    calendarGrid.innerHTML = calendarHTML;
}

function prevMonth() {
    console.log('Previous month');
}

function nextMonth() {
    console.log('Next month');
}

// Modal Functions
function showModal(title, content) {
    const modal = document.getElementById('modal-overlay');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    
    modalTitle.textContent = title;
    modalBody.innerHTML = content;
    modal.classList.add('active');
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('modal-overlay');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Patient Functions
function showAddPatientModal() {
    const content = `
        <form class="patient-form">
            <div class="form-row">
                <div class="form-group">
                    <label>Nome Completo</label>
                    <input type="text" required>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" required>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Telefone</label>
                    <input type="tel" required>
                </div>
                <div class="form-group">
                    <label>Data de Nascimento</label>
                    <input type="date" required>
                </div>
            </div>
            <div class="form-group">
                <label>Observações</label>
                <textarea rows="3"></textarea>
            </div>
            <div class="form-actions">
                <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
                <button type="submit" class="btn btn-primary">Salvar Paciente</button>
            </div>
        </form>
    `;
    showModal('Novo Paciente', content);
}

function viewPatient(id) {
    console.log('View patient:', id);
}

function editPatient(id) {
    console.log('Edit patient:', id);
}

function deletePatient(id) {
    if (confirm('Tem certeza que deseja excluir este paciente?')) {
        console.log('Delete patient:', id);
    }
}

// Appointment Functions
function showAddAppointmentModal() {
    const content = `
        <form class="appointment-form">
            <div class="form-row">
                <div class="form-group">
                    <label>Paciente</label>
                    <select required>
                        <option value="">Selecione um paciente</option>
                        <option value="1">Maria Silva</option>
                        <option value="2">João Santos</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Data</label>
                    <input type="date" required>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Horário</label>
                    <input type="time" required>
                </div>
                <div class="form-group">
                    <label>Duração (min)</label>
                    <select>
                        <option value="30">30 minutos</option>
                        <option value="60" selected>60 minutos</option>
                        <option value="90">90 minutos</option>
                    </select>
                </div>
            </div>
            <div class="form-group">
                <label>Observações</label>
                <textarea rows="3"></textarea>
            </div>
            <div class="form-actions">
                <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
                <button type="submit" class="btn btn-primary">Agendar</button>
            </div>
        </form>
    `;
    showModal('Novo Agendamento', content);
}

// Nutrition Plan Functions
function showCreatePlanModal() {
    const content = `
        <form class="plan-form">
            <div class="form-row">
                <div class="form-group">
                    <label>Nome do Plano</label>
                    <input type="text" required>
                </div>
                <div class="form-group">
                    <label>Paciente</label>
                    <select required>
                        <option value="">Selecione um paciente</option>
                        <option value="1">Maria Silva</option>
                        <option value="2">João Santos</option>
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Objetivo</label>
                    <select required>
                        <option value="">Selecione o objetivo</option>
                        <option value="weight_loss">Emagrecimento</option>
                        <option value="weight_gain">Ganho de Peso</option>
                        <option value="maintenance">Manutenção</option>
                        <option value="muscle_gain">Ganho de Massa</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Duração (meses)</label>
                    <input type="number" min="1" max="12" value="3">
                </div>
            </div>
            <div class="form-group">
                <label>Descrição</label>
                <textarea rows="4" placeholder="Descreva o plano nutricional..."></textarea>
            </div>
            <div class="form-actions">
                <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
                <button type="submit" class="btn btn-primary">Criar Plano</button>
            </div>
        </form>
    `;
    showModal('Criar Plano Nutricional', content);
}

// Utility Functions
function showNotifications() {
    const content = `
        <div class="notifications-list">
            <div class="notification-item unread">
                <i class="fas fa-user-plus"></i>
                <div class="notification-content">
                    <p>Novo paciente cadastrado</p>
                    <span>há 2 horas</span>
                </div>
            </div>
            <div class="notification-item">
                <i class="fas fa-calendar"></i>
                <div class="notification-content">
                    <p>Consulta agendada para amanhã</p>
                    <span>há 4 horas</span>
                </div>
            </div>
            <div class="notification-item">
                <i class="fas fa-dollar-sign"></i>
                <div class="notification-content">
                    <p>Pagamento recebido</p>
                    <span>há 6 horas</span>
                </div>
            </div>
        </div>
        <div class="notification-actions">
            <button class="btn btn-secondary" onclick="closeModal()">Fechar</button>
            <button class="btn btn-primary">Marcar todas como lidas</button>
        </div>
    `;
    showModal('Notificações', content);
}

function showQuickAdd() {
    const content = `
        <div class="quick-add-options">
            <button class="quick-add-btn" onclick="closeModal(); showAddPatientModal();">
                <i class="fas fa-user-plus"></i>
                <span>Novo Paciente</span>
            </button>
            <button class="quick-add-btn" onclick="closeModal(); showAddAppointmentModal();">
                <i class="fas fa-calendar-plus"></i>
                <span>Agendar Consulta</span>
            </button>
            <button class="quick-add-btn" onclick="closeModal(); showCreatePlanModal();">
                <i class="fas fa-clipboard-list"></i>
                <span>Criar Plano</span>
            </button>
        </div>
    `;
    showModal('Ação Rápida', content);
}

function logout() {
    if (confirm('Tem certeza que deseja sair?')) {
        window.location.href = 'index.html';
    }
}

// Data Loading Functions
function loadDashboardData() {
    console.log('Loading dashboard data...');
    animateStats();
}

function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-details h3');
    statNumbers.forEach(stat => {
        const finalValue = stat.textContent;
        const isNumber = !isNaN(parseInt(finalValue));
        
        if (isNumber) {
            const target = parseInt(finalValue);
            let current = 0;
            const increment = target / 20;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = finalValue;
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(current);
                }
            }, 50);
        }
    });
}

// Filter Functions
function clearFilters() {
    document.getElementById('statusFilter').value = '';
    document.getElementById('dateFilter').value = '';
    console.log('Filters cleared');
}

// Pagination Functions
function prevPage() {
    console.log('Previous page');
}

function nextPage() {
    console.log('Next page');
}

// Form Handlers
document.addEventListener('submit', function(e) {
    if (e.target.classList.contains('patient-form')) {
        e.preventDefault();
        console.log('Patient form submitted');
        closeModal();
        showSuccessMessage('Paciente cadastrado com sucesso!');
    }
    
    if (e.target.classList.contains('appointment-form')) {
        e.preventDefault();
        console.log('Appointment form submitted');
        closeModal();
        showSuccessMessage('Agendamento criado com sucesso!');
    }
    
    if (e.target.classList.contains('plan-form')) {
        e.preventDefault();
        console.log('Plan form submitted');
        closeModal();
        showSuccessMessage('Plano nutricional criado com sucesso!');
    }
});

function showSuccessMessage(message) {
    const toast = document.createElement('div');
    toast.className = 'toast success';
    toast.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}
