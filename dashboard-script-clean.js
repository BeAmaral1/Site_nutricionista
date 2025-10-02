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
        'messages': 'Mensagens',
        'settings': 'Configurações'
    };
    
    const headerTitle = document.querySelector('.header-left h1');
    if (headerTitle && titles[sectionName]) {
        headerTitle.textContent = titles[sectionName];
    }
}

// Search functionality
function initializeSearch() {
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            filterPatients(searchTerm);
        });
    }
}

function filterPatients(searchTerm) {
    const rows = document.querySelectorAll('.patients-table tbody tr');
    
    rows.forEach(row => {
        const patientCell = row.querySelector('.patient-cell');
        if (patientCell) {
            const nameEl = patientCell.querySelector('strong');
            const emailEl = patientCell.querySelector('small');
            
            const name = nameEl ? nameEl.textContent.toLowerCase() : '';
            const email = emailEl ? emailEl.textContent.toLowerCase() : '';
            
            const matchesSearch = name.includes(searchTerm) || email.includes(searchTerm);
            row.style.display = matchesSearch ? '' : 'none';
        }
    });
}

// Calendar functionality
function initializeCalendar() {
    const calendarGrid = document.getElementById('calendar-days');
    if (calendarGrid) {
        generateCalendar(new Date());
    }
}

function generateCalendar(date) {
    const calendarGrid = document.getElementById('calendar-days');
    if (!calendarGrid) return;
    
    const year = date.getFullYear();
    const month = date.getMonth();
    
    // Clear previous calendar
    calendarGrid.innerHTML = '';
    
    // Get first day of month and number of days
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day empty';
        calendarGrid.appendChild(emptyDay);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = day;
        
        // Highlight today
        const today = new Date();
        if (year === today.getFullYear() && 
            month === today.getMonth() && 
            day === today.getDate()) {
            dayElement.classList.add('today');
        }
        
        // Add click handler
        dayElement.addEventListener('click', function() {
            selectCalendarDay(this, year, month, day);
        });
        
        calendarGrid.appendChild(dayElement);
    }
    
    // Update month/year display
    const monthNames = [
        'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
        'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];
    
    const monthYear = document.getElementById('calendar-month-year');
    if (monthYear) {
        monthYear.textContent = `${monthNames[month]} ${year}`;
    }
}

function selectCalendarDay(dayElement, year, month, day) {
    // Remove previous selection
    document.querySelectorAll('.calendar-day.selected').forEach(el => {
        el.classList.remove('selected');
    });
    
    // Add selection to clicked day
    dayElement.classList.add('selected');
    
    // Load appointments for selected day
    loadAppointmentsForDay(year, month, day);
}

function changeCalendarMonth(direction) {
    const monthYear = document.getElementById('calendar-month-year');
    if (!monthYear) return;
    
    const currentText = monthYear.textContent;
    const [monthName, year] = currentText.split(' ');
    
    const monthNames = [
        'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
        'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];
    
    let currentMonth = monthNames.indexOf(monthName);
    let currentYear = parseInt(year);
    
    currentMonth += direction;
    
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    } else if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    
    generateCalendar(new Date(currentYear, currentMonth, 1));
}

function loadAppointmentsForDay(year, month, day) {
    // Mock data - in real app, this would come from API
    const appointments = [
        { time: '09:00', patient: 'Maria Silva', service: 'Consulta Nutricional' },
        { time: '11:00', patient: 'João Santos', service: 'Acompanhamento' }
    ];
    
    // Update appointments display
    console.log(`Appointments for ${day}/${month + 1}/${year}:`, appointments);
}

// Data loading functions
function loadDashboardData() {
    loadStats();
    loadRecentAppointments();
    loadRecentPatients();
}

function loadStats() {
    const stats = {
        patients: 24,
        appointments: 8,
        revenue: 3200,
        satisfaction: 4.8
    };
    
    // Verificar se os elementos existem antes de tentar atualizá-los
    const statCards = document.querySelectorAll('.stat-card h3');
    if (statCards.length >= 4) {
        statCards[0].textContent = stats.patients;
        statCards[1].textContent = stats.appointments;
        statCards[2].textContent = `R$ ${stats.revenue.toLocaleString()}`;
        statCards[3].textContent = stats.satisfaction;
    }
}

function loadRecentAppointments() {
    const appointments = [
        { time: '09:00', date: 'Hoje', patient: 'Maria Silva', service: 'Consulta Nutricional', status: 'confirmed' },
        { time: '10:30', date: 'Hoje', patient: 'João Santos', service: 'Acompanhamento', status: 'confirmed' },
        { time: '14:00', date: 'Hoje', patient: 'Ana Costa', service: 'Primeira Consulta', status: 'pending' }
    ];
    
    const container = document.querySelector('.appointments-list');
    if (!container) return;
    
    // Clear existing appointments
    const existingItems = container.querySelectorAll('.appointment-item');
    existingItems.forEach(item => item.remove());
    
    appointments.forEach(appointment => {
        const appointmentElement = createAppointmentElement(appointment);
        container.appendChild(appointmentElement);
    });
}

function createAppointmentElement(appointment) {
    const item = document.createElement('div');
    item.className = 'appointment-item';
    
    item.innerHTML = `
        <div class="appointment-time">
            <span class="time">${appointment.time}</span>
            <span class="date">${appointment.date}</span>
        </div>
        <div class="appointment-details">
            <h4>${appointment.patient}</h4>
            <p>${appointment.service}</p>
        </div>
        <div class="appointment-status ${appointment.status}">
            <i class="fas ${appointment.status === 'confirmed' ? 'fa-check-circle' : 'fa-clock'}"></i>
        </div>
    `;
    
    return item;
}

function loadRecentPatients() {
    // This function can be implemented to load recent patients data
    console.log('Loading recent patients...');
}

// Modal functions
function closeModal() {
    const modals = document.querySelectorAll('.modal-overlay');
    modals.forEach(modal => {
        modal.classList.remove('active');
    });
}

function openPatientModal() {
    const modal = document.getElementById('patientModal');
    if (modal) {
        modal.style.display = 'block';
    }
}

// Utility functions
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check' : 'fa-exclamation'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(toast);
    
    // Show toast
    setTimeout(() => toast.classList.add('show'), 100);
    
    // Hide toast after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => document.body.removeChild(toast), 300);
    }, 3000);
}

// Export functions for global use
window.toggleSidebar = toggleSidebar;
window.closeSidebar = closeSidebar;
window.showSection = showSection;
window.changeCalendarMonth = changeCalendarMonth;
window.openPatientModal = openPatientModal;
window.closeModal = closeModal;
window.showToast = showToast;
