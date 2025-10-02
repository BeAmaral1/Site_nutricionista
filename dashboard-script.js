// Dashboard JavaScript - Completo e Responsivo
    const menuToggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.dashboard-sidebar');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const target = item.dataset.section;
            
            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // Show target section
            sections.forEach(section => section.classList.remove('active'));
            const targetSection = document.getElementById(target);
            if (targetSection) {
                targetSection.classList.add('active');
            }
            
            // Update page title
            const sectionTitle = item.querySelector('span').textContent;
            document.querySelector('.header-left h1').textContent = sectionTitle;
            
            // Close sidebar on mobile
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('open');
            }
        });
    });

    // Mobile menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
    }

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768 && 
            !sidebar.contains(e.target) && 
            !menuToggle.contains(e.target)) {
            sidebar.classList.remove('open');
        }
    });

// Charts initialization
function initializeCharts() {
    initializeRevenueChart();
    initializeAppointmentsChart();
    initializePatientsChart();
}

function initializeRevenueChart() {
    const ctx = document.getElementById('revenueChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
            datasets: [{
                label: 'Receita (R$)',
                data: [12000, 15000, 18000, 16000, 22000, 25000, 28000, 26000, 30000, 32000, 35000, 38000],
                borderColor: '#4CAF50',
                backgroundColor: 'rgba(76, 175, 80, 0.1)',
                borderWidth: 3,
                fill: true,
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
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return 'R$ ' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });
}

function initializeAppointmentsChart() {
    const ctx = document.getElementById('appointmentsChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Confirmadas', 'Pendentes', 'Canceladas'],
            datasets: [{
                data: [65, 25, 10],
                backgroundColor: ['#4CAF50', '#FFC107', '#f44336'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function initializePatientsChart() {
    const ctx = document.getElementById('patientsChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Novos', 'Ativos', 'Inativos', 'Concluídos'],
            datasets: [{
                label: 'Pacientes',
                data: [15, 45, 8, 22],
                backgroundColor: ['#2196F3', '#4CAF50', '#FF9800', '#9C27B0'],
                borderRadius: 8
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
                    beginAtZero: true
                }
            }
        }
    });
}

// Modal management
function initializeModals() {
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.close');
    
    closeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal');
            closeModal(modal);
        });
    });

    // Close modal when clicking outside
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal);
            }
        });
    });

    // Patient form submission
    const patientForm = document.getElementById('patientForm');
    if (patientForm) {
        patientForm.addEventListener('submit', handlePatientSubmit);
    }
    
    // Nutrition form submission
    const nutritionForm = document.getElementById('nutritionForm');
    if (nutritionForm) {
        nutritionForm.addEventListener('submit', handleNutritionSubmit);
    }
    
    // Transaction form submission
    const transactionForm = document.getElementById('transactionForm');
    if (transactionForm) {
        transactionForm.addEventListener('submit', handleTransactionSubmit);
    }
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modal) {
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        // Reset form if exists
        const form = modal.querySelector('form');
        if (form) {
            form.reset();
        }
    }
}

// Patient management
function handlePatientSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const patientData = {
        id: Date.now(),
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        birthDate: formData.get('birthDate'),
        gender: formData.get('gender'),
        weight: formData.get('weight'),
        height: formData.get('height'),
        objective: formData.get('objective'),
        restrictions: formData.get('restrictions'),
        status: 'new',
        progress: 0,
        createdAt: new Date().toISOString()
    };

    // Save patient data
    savePatient(patientData);
    
    // Close modal
    closeModal(document.getElementById('patientModal'));
    
    // Refresh patients list
    loadPatients();
    
    // Show success notification
    showNotification('Paciente adicionado com sucesso!', 'success');
}

function savePatient(patientData) {
    let patients = JSON.parse(localStorage.getItem('patients') || '[]');
    patients.push(patientData);
    localStorage.setItem('patients', JSON.stringify(patients));
}

function loadPatients() {
    const patients = JSON.parse(localStorage.getItem('patients') || '[]');
    const tbody = document.querySelector('.patients-table tbody');
    
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    patients.forEach(patient => {
        const row = createPatientRow(patient);
        tbody.appendChild(row);
    });
}

function createPatientRow(patient) {
    const tr = document.createElement('tr');
    const age = calculateAge(patient.birthDate);
    const bmi = calculateBMI(patient.weight, patient.height);
    
    tr.innerHTML = `
        <td>
            <div class="patient-cell">
                <img src="https://via.placeholder.com/32x32/4CAF50/white?text=${patient.name.charAt(0)}" alt="${patient.name}">
                <div>
                    <strong>${patient.name}</strong>
                    <small>${patient.email}</small>
                </div>
            </div>
        </td>
        <td>${age} anos</td>
        <td>${patient.phone}</td>
        <td>
            <div class="progress-cell">
                <span>${patient.progress}%</span>
                <div class="mini-progress">
                    <div class="mini-progress-fill" style="width: ${patient.progress}%"></div>
                </div>
            </div>
        </td>
        <td>
            <span class="status-badge ${patient.status}">
                ${getStatusText(patient.status)}
            </span>
        </td>
        <td>
            <div class="action-buttons">
                <button class="btn-action" onclick="viewPatient(${patient.id})" title="Ver detalhes">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-action" onclick="editPatient(${patient.id})" title="Editar">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-action" onclick="deletePatient(${patient.id})" title="Excluir">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </td>
    `;
    
    return tr;
}

function calculateAge(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    
    return age;
}

function calculateBMI(weight, height) {
    const heightInMeters = height / 100;
    return (weight / (heightInMeters * heightInMeters)).toFixed(1);
}

function getStatusText(status) {
    const statusMap = {
        'new': 'Novo',
        'active': 'Ativo',
        'inactive': 'Inativo',
        'completed': 'Concluído'
    };
    return statusMap[status] || status;
}

// Patient actions
function viewPatient(id) {
    const patients = JSON.parse(localStorage.getItem('patients') || '[]');
    const patient = patients.find(p => p.id === id);
    
    if (patient) {
        // Implement patient details view
        showNotification(`Visualizando paciente: ${patient.name}`, 'info');
    }
}

function editPatient(id) {
    const patients = JSON.parse(localStorage.getItem('patients') || '[]');
    const patient = patients.find(p => p.id === id);
    
    if (patient) {
        // Populate form with patient data
        const form = document.getElementById('patientForm');
        form.name.value = patient.name;
        form.email.value = patient.email;
        form.phone.value = patient.phone;
        form.birthDate.value = patient.birthDate;
        form.gender.value = patient.gender;
        form.weight.value = patient.weight;
        form.height.value = patient.height;
        form.objective.value = patient.objective;
        form.restrictions.value = patient.restrictions;
        
        // Store patient ID for update
        form.dataset.patientId = id;
        
        openModal('patientModal');
    }
}

function deletePatient(id) {
    if (confirm('Tem certeza que deseja excluir este paciente?')) {
        let patients = JSON.parse(localStorage.getItem('patients') || '[]');
        patients = patients.filter(p => p.id !== id);
        localStorage.setItem('patients', JSON.stringify(patients));
        
        loadPatients();
        showNotification('Paciente excluído com sucesso!', 'success');
    }
}

// Filters
function initializeFilters() {
    const searchInput = document.getElementById('patientsSearch');
    const statusFilter = document.getElementById('statusFilter');
    
    if (searchInput) {
        searchInput.addEventListener('input', filterPatients);
    }
    
    if (statusFilter) {
        statusFilter.addEventListener('change', filterPatients);
    }
}

function filterPatients() {
    const searchTerm = document.getElementById('patientsSearch')?.value.toLowerCase() || '';
    const statusFilter = document.getElementById('statusFilter')?.value || '';
    
    const rows = document.querySelectorAll('.patients-table tbody tr');
    
    rows.forEach(row => {
        const name = row.querySelector('.patient-cell strong').textContent.toLowerCase();
        const email = row.querySelector('.patient-cell small').textContent.toLowerCase();
        const status = row.querySelector('.status-badge').className.split(' ')[1];
        
        const matchesSearch = name.includes(searchTerm) || email.includes(searchTerm);
        const matchesStatus = !statusFilter || status === statusFilter;
        
        row.style.display = matchesSearch && matchesStatus ? '' : 'none';
    });
}

// Calendar
function initializeCalendar() {
    const currentDate = new Date();
    updateCalendarDisplay(currentDate);
    generateCalendarDays(currentDate);
    
    // Calendar navigation
    const prevBtn = document.getElementById('prevMonth');
    const nextBtn = document.getElementById('nextMonth');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentDate.setMonth(currentDate.getMonth() - 1);
            updateCalendarDisplay(currentDate);
            generateCalendarDays(currentDate);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentDate.setMonth(currentDate.getMonth() + 1);
            updateCalendarDisplay(currentDate);
            generateCalendarDays(currentDate);
        });
    }
}

function updateCalendarDisplay(date) {
    const monthNames = [
        'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
        'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];
    
    const monthYear = document.getElementById('currentMonth');
    if (monthYear) {
        monthYear.textContent = `${monthNames[date.getMonth()]} ${date.getFullYear()}`;
    }
}

function generateCalendarDays(date) {
    const calendarDays = document.getElementById('calendarDays');
    if (!calendarDays) return;
    
    calendarDays.innerHTML = '';
    
    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
    const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    for (let i = 0; i < 42; i++) {
        const currentDay = new Date(startDate);
        currentDay.setDate(startDate.getDate() + i);
        
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = currentDay.getDate();
        
        if (currentDay.getMonth() !== date.getMonth()) {
            dayElement.classList.add('other-month');
        }
        
        if (currentDay.toDateString() === new Date().toDateString()) {
            dayElement.classList.add('today');
        }
        
        // Add appointments indicator (mock data)
        if (Math.random() > 0.7) {
            dayElement.classList.add('has-appointments');
        }
        
        calendarDays.appendChild(dayElement);
    }
}

// Data loading
function loadDashboardData() {
    loadStats();
    loadRecentAppointments();
    loadRecentPatients();
    loadPatients();
    loadEnhancedDashboardData();
}

function loadStats() {
    // Mock data - in real app, this would come from API
    const stats = {
        patients: 24,
        appointments: 8,
        revenue: 3200,
        satisfaction: 4.8
    };
    
    // Verificar se os elementos existem antes de tentar atualizá-los
    const totalPatientsEl = document.getElementById('totalPatients');
    const monthlyAppointmentsEl = document.getElementById('monthlyAppointments');
    const monthlyRevenueEl = document.getElementById('monthlyRevenue');
    const satisfactionEl = document.getElementById('satisfaction');
    
    if (totalPatientsEl) totalPatientsEl.textContent = stats.patients;
    if (monthlyAppointmentsEl) monthlyAppointmentsEl.textContent = stats.appointments;
    if (monthlyRevenueEl) monthlyRevenueEl.textContent = `R$ ${stats.revenue.toLocaleString()}`;
    if (satisfactionEl) satisfactionEl.textContent = stats.satisfaction;
}

function loadRecentAppointments() {
    const appointments = [
        { time: '09:00', date: 'Hoje', patient: 'Maria Silva', service: 'Consulta Nutricional', status: 'confirmed' },
        { time: '10:30', date: 'Hoje', patient: 'João Santos', service: 'Acompanhamento', status: 'confirmed' },
        { time: '14:00', date: 'Hoje', patient: 'Ana Costa', service: 'Primeira Consulta', status: 'pending' },
        { time: '15:30', date: 'Amanhã', patient: 'Pedro Lima', service: 'Consulta Nutricional', status: 'confirmed' }
    ];
    
    const container = document.querySelector('.appointments-list');
    if (!container) return;
    
    container.innerHTML = '';
    
    appointments.forEach(appointment => {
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
                <i class="fas ${appointment.status === 'confirmed' ? 'fa-check' : 'fa-clock'}"></i>
            </div>
        `;
        container.appendChild(item);
    });
}

function loadRecentPatients() {
    const patients = [
        { name: 'Maria Silva', email: 'maria@email.com', progress: 85, avatar: 'M' },
        { name: 'João Santos', email: 'joao@email.com', progress: 72, avatar: 'J' },
        { name: 'Ana Costa', email: 'ana@email.com', progress: 45, avatar: 'A' },
        { name: 'Pedro Lima', email: 'pedro@email.com', progress: 90, avatar: 'P' }
    ];
    
    const container = document.querySelector('.patients-list');
    if (!container) return;
    
    container.innerHTML = '';
    
    patients.forEach(patient => {
        const item = document.createElement('div');
        item.className = 'patient-item';
        item.innerHTML = `
            <div class="patient-avatar">
                <img src="https://via.placeholder.com/40x40/4CAF50/white?text=${patient.avatar}" alt="${patient.name}">
            </div>
            <div class="patient-info">
                <h4>${patient.name}</h4>
                <p>${patient.email}</p>
            </div>
            <div class="patient-progress">
                <div class="progress-text">${patient.progress}%</div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${patient.progress}%"></div>
                </div>
            </div>
        `;
        container.appendChild(item);
    });
}

// Event listeners
function setupEventListeners() {
    // Quick add button
    const quickAddBtn = document.querySelector('.quick-add-btn');
    if (quickAddBtn) {
        quickAddBtn.addEventListener('click', () => {
            openModal('patientModal');
        });
    }
    
    // Add patient button
    const addPatientBtn = document.getElementById('addPatientBtn');
    if (addPatientBtn) {
        addPatientBtn.addEventListener('click', () => {
            openModal('patientModal');
        });
    }
    
    // Notification button
    const notificationBtn = document.querySelector('.notification-btn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', () => {
            showNotification('Você tem 3 novas notificações', 'info');
        });
    }
    
    // Search functionality
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            // Implement global search
            console.log('Searching for:', e.target.value);
        });
    }
}

// Notifications
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${getNotificationIcon(type)}"></i>
        <span>${message}</span>
        <button class="close-notification">&times;</button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
        display: flex;
        align-items: center;
        gap: 0.75rem;
        z-index: 10001;
        border-left: 4px solid ${getNotificationColor(type)};
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Close button
    const closeBtn = notification.querySelector('.close-notification');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    return icons[type] || icons.info;
}

function getNotificationColor(type) {
    const colors = {
        success: '#4CAF50',
        error: '#f44336',
        warning: '#FF9800',
        info: '#2196F3'
    };
    return colors[type] || colors.info;
}

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .notification {
        animation: slideIn 0.3s ease;
    }
    
    .close-notification {
        background: none;
        border: none;
        font-size: 1.2rem;
        cursor: pointer;
        color: #666;
        margin-left: auto;
    }
`;
document.head.appendChild(style);

// Nutrition plan management
function handleNutritionSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const nutritionData = {
        id: Date.now(),
        patientId: formData.get('planPatient'),
        type: formData.get('planType'),
        calories: formData.get('calories'),
        meals: formData.get('meals'),
        notes: formData.get('planNotes'),
        createdAt: new Date().toISOString()
    };

    // Save nutrition plan
    saveNutritionPlan(nutritionData);
    
    // Close modal
    closeModal(document.getElementById('nutritionModal'));
    
    // Show success notification
    showNotification('Plano nutricional criado com sucesso!', 'success');
}

function saveNutritionPlan(planData) {
    let plans = JSON.parse(localStorage.getItem('nutritionPlans') || '[]');
    plans.push(planData);
    localStorage.setItem('nutritionPlans', JSON.stringify(plans));
}

// Transaction management
function handleTransactionSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const transactionData = {
        id: Date.now(),
        type: formData.get('transactionType'),
        amount: parseFloat(formData.get('transactionAmount')),
        category: formData.get('transactionCategory'),
        date: formData.get('transactionDate'),
        description: formData.get('transactionDescription'),
        createdAt: new Date().toISOString()
    };

    // Save transaction
    saveTransaction(transactionData);
    
    // Close modal
    closeModal(document.getElementById('transactionModal'));
    
    // Refresh finance data
    loadFinanceData();
    
    // Show success notification
    showNotification('Transação salva com sucesso!', 'success');
}

function saveTransaction(transactionData) {
    let transactions = JSON.parse(localStorage.getItem('transactions') || '[]');
    transactions.push(transactionData);
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

function loadFinanceData() {
    const transactions = JSON.parse(localStorage.getItem('transactions') || '[]');
    
    // Calculate totals
    let revenue = 0;
    let expenses = 0;
    
    transactions.forEach(transaction => {
        if (transaction.type === 'receita') {
            revenue += transaction.amount;
        } else {
            expenses += transaction.amount;
        }
    });
    
    const profit = revenue - expenses;
    
    // Update UI
    const revenueElement = document.querySelector('.finance-card.revenue .finance-details h3');
    const expensesElement = document.querySelector('.finance-card.expenses .finance-details h3');
    const profitElement = document.querySelector('.finance-card.profit .finance-details h3');
    
    if (revenueElement) revenueElement.textContent = `R$ ${revenue.toLocaleString()}`;
    if (expensesElement) expensesElement.textContent = `R$ ${expenses.toLocaleString()}`;
    if (profitElement) profitElement.textContent = `R$ ${profit.toLocaleString()}`;
}

// Load patient options in nutrition form
function loadPatientOptions() {
    const patients = JSON.parse(localStorage.getItem('patients') || '[]');
    const select = document.getElementById('planPatient');
    
    if (select) {
        select.innerHTML = '<option value="">Selecione o paciente...</option>';
        patients.forEach(patient => {
            const option = document.createElement('option');
            option.value = patient.id;
            option.textContent = patient.name;
            select.appendChild(option);
        });
    }
}

// Enhanced chart initialization
function initializeAdditionalCharts() {
    // Monthly Revenue Chart
    const monthlyRevenueCtx = document.getElementById('monthlyRevenueChart');
    if (monthlyRevenueCtx) {
        new Chart(monthlyRevenueCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
                datasets: [{
                    label: 'Receita Mensal',
                    data: [12000, 15000, 18000, 16000, 22000, 25000],
                    borderColor: '#4CAF50',
                    backgroundColor: 'rgba(76, 175, 80, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return 'R$ ' + value.toLocaleString();
                            }
                        }
                    }
                }
            }
        });
    }

    // Services Distribution Chart
    const servicesCtx = document.getElementById('servicesChart');
    if (servicesCtx) {
        new Chart(servicesCtx, {
            type: 'doughnut',
            data: {
                labels: ['Consulta Inicial', 'Retorno', 'Plano Nutricional', 'Online'],
                datasets: [{
                    data: [35, 25, 30, 10],
                    backgroundColor: ['#4CAF50', '#2196F3', '#FF9800', '#9C27B0'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom' }
                }
            }
        });
    }

    // Revenue by Category Chart
    const revenueCategoryCtx = document.getElementById('revenueByCategory');
    if (revenueCategoryCtx) {
        new Chart(revenueCategoryCtx, {
            type: 'pie',
            data: {
                labels: ['Consultas', 'Planos', 'Acompanhamento'],
                datasets: [{
                    data: [45, 35, 20],
                    backgroundColor: ['#4CAF50', '#2196F3', '#FF9800'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom' }
                }
            }
        });
    }
}

// Initialize circular progress bars
function initializeCircularProgress() {
    const progressElements = document.querySelectorAll('.circular-progress');
    progressElements.forEach(element => {
        const progress = element.dataset.progress;
        const degrees = (progress / 100) * 360;
        element.style.background = `conic-gradient(var(--primary-color) ${degrees}deg, var(--gray-200) ${degrees}deg)`;
    });
}

// Enhanced data loading
function loadEnhancedDashboardData() {
    loadDashboardData();
    loadPatientOptions();
    loadFinanceData();
    initializeAdditionalCharts();
    initializeCircularProgress();
}

// Export functions for global access
window.openModal = openModal;
window.closeModal = closeModal;
window.viewPatient = viewPatient;
window.editPatient = editPatient;
window.deletePatient = deletePatient;
window.handleNutritionSubmit = handleNutritionSubmit;
window.handleTransactionSubmit = handleTransactionSubmit;
