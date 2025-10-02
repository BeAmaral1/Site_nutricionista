// Sistema de Lembretes Automáticos - Nutricionista
class ReminderSystem {
    constructor() {
        try {
            this.reminders = JSON.parse(localStorage.getItem('reminders') || '[]');
        } catch (e) {
            this.reminders = [];
        }
        
        try {
            this.settings = JSON.parse(localStorage.getItem('reminderSettings') || JSON.stringify(this.getDefaultSettings()));
        } catch (e) {
            this.settings = this.getDefaultSettings();
        }
        this.activeTimers = new Map();
        
        this.init();
    }
    
    getDefaultSettings() {
        return {
            appointmentReminders: {
                enabled: true,
                times: [24, 2, 0.5] // horas antes da consulta
            },
            followUpReminders: {
                enabled: true,
                days: [7, 30] // dias após a consulta
            },
            paymentReminders: {
                enabled: true,
                days: [1, 3, 7] // dias após vencimento
            },
            nutritionPlanReminders: {
                enabled: true,
                days: [7, 14, 30] // dias para revisão do plano
            },
            customReminders: {
                enabled: true
            }
        };
    }
    
    init() {
        this.scheduleAllReminders();
        this.startReminderChecker();
        
        // Verificar lembretes pendentes ao carregar
        this.checkPendingReminders();
    }
    
    // Agendar todos os lembretes
    scheduleAllReminders() {
        // Limpar timers existentes
        this.activeTimers.forEach(timer => clearTimeout(timer));
        this.activeTimers.clear();
        
        // Agendar lembretes de consultas
        if (this.settings.appointmentReminders.enabled) {
            this.scheduleAppointmentReminders();
        }
        
        // Agendar lembretes de follow-up
        if (this.settings.followUpReminders.enabled) {
            this.scheduleFollowUpReminders();
        }
        
        // Agendar lembretes de pagamento
        if (this.settings.paymentReminders.enabled) {
            this.schedulePaymentReminders();
        }
        
        // Agendar lembretes de planos nutricionais
        if (this.settings.nutritionPlanReminders.enabled) {
            this.scheduleNutritionPlanReminders();
        }
        
        // Agendar lembretes customizados
        this.scheduleCustomReminders();
    }
    
    // Agendar lembretes de consultas
    scheduleAppointmentReminders() {
        const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
        const now = new Date();
        
        appointments.forEach(appointment => {
            if (appointment.status === 'confirmed') {
                const appointmentDate = new Date(`${appointment.date} ${appointment.time}`);
                
                this.settings.appointmentReminders.times.forEach(hours => {
                    const reminderTime = new Date(appointmentDate.getTime() - (hours * 60 * 60 * 1000));
                    
                    if (reminderTime > now) {
                        const reminderId = `appointment_${appointment.id}_${hours}h`;
                        
                        const timer = setTimeout(() => {
                            this.sendAppointmentReminder(appointment, hours);
                        }, reminderTime.getTime() - now.getTime());
                        
                        this.activeTimers.set(reminderId, timer);
                    }
                });
            }
        });
    }
    
    // Enviar lembrete de consulta
    sendAppointmentReminder(appointment, hours) {
        const message = hours >= 1 
            ? `Lembrete: Você tem uma consulta agendada em ${hours} hora(s)`
            : `Lembrete: Sua consulta é em ${hours * 60} minutos`;
            
        const notification = {
            id: Date.now(),
            type: 'appointment',
            title: 'Lembrete de Consulta',
            message: message,
            data: appointment,
            timestamp: new Date().toISOString(),
            read: false
        };
        
        this.addNotification(notification);
        this.showPushNotification(notification);
        
        // Enviar WhatsApp se configurado
        if (appointment.phone) {
            this.sendWhatsAppReminder(appointment, message);
        }
    }
    
    // Agendar lembretes de follow-up
    scheduleFollowUpReminders() {
        const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
        const now = new Date();
        
        appointments.forEach(appointment => {
            if (appointment.status === 'completed') {
                const appointmentDate = new Date(appointment.date);
                
                this.settings.followUpReminders.days.forEach(days => {
                    const reminderDate = new Date(appointmentDate.getTime() + (days * 24 * 60 * 60 * 1000));
                    
                    if (reminderDate > now) {
                        const reminderId = `followup_${appointment.id}_${days}d`;
                        
                        const timer = setTimeout(() => {
                            this.sendFollowUpReminder(appointment, days);
                        }, reminderDate.getTime() - now.getTime());
                        
                        this.activeTimers.set(reminderId, timer);
                    }
                });
            }
        });
    }
    
    // Enviar lembrete de follow-up
    sendFollowUpReminder(appointment, days) {
        const notification = {
            id: Date.now(),
            type: 'followup',
            title: 'Lembrete de Acompanhamento',
            message: `Que tal agendar um retorno? Já se passaram ${days} dias desde sua última consulta.`,
            data: appointment,
            timestamp: new Date().toISOString(),
            read: false
        };
        
        this.addNotification(notification);
        this.showPushNotification(notification);
    }
    
    // Agendar lembretes de pagamento
    schedulePaymentReminders() {
        const transactions = JSON.parse(localStorage.getItem('transactions') || '[]');
        const now = new Date();
        
        transactions.forEach(transaction => {
            if (transaction.type === 'receita' && transaction.status === 'pendente') {
                const dueDate = new Date(transaction.dueDate || transaction.date);
                
                this.settings.paymentReminders.days.forEach(days => {
                    const reminderDate = new Date(dueDate.getTime() + (days * 24 * 60 * 60 * 1000));
                    
                    if (reminderDate > now) {
                        const reminderId = `payment_${transaction.id}_${days}d`;
                        
                        const timer = setTimeout(() => {
                            this.sendPaymentReminder(transaction, days);
                        }, reminderDate.getTime() - now.getTime());
                        
                        this.activeTimers.set(reminderId, timer);
                    }
                });
            }
        });
    }
    
    // Enviar lembrete de pagamento
    sendPaymentReminder(transaction, days) {
        const notification = {
            id: Date.now(),
            type: 'payment',
            title: 'Lembrete de Pagamento',
            message: `Pagamento em atraso há ${days} dias: ${transaction.description} - R$ ${transaction.amount}`,
            data: transaction,
            timestamp: new Date().toISOString(),
            read: false
        };
        
        this.addNotification(notification);
        this.showPushNotification(notification);
    }
    
    // Agendar lembretes de planos nutricionais
    scheduleNutritionPlanReminders() {
        const nutritionPlans = JSON.parse(localStorage.getItem('nutritionPlans') || '[]');
        const now = new Date();
        
        nutritionPlans.forEach(plan => {
            if (plan.status === 'ativo') {
                const planDate = new Date(plan.startDate || plan.createdAt);
                
                this.settings.nutritionPlanReminders.days.forEach(days => {
                    const reminderDate = new Date(planDate.getTime() + (days * 24 * 60 * 60 * 1000));
                    
                    if (reminderDate > now) {
                        const reminderId = `nutrition_${plan.id}_${days}d`;
                        
                        const timer = setTimeout(() => {
                            this.sendNutritionPlanReminder(plan, days);
                        }, reminderDate.getTime() - now.getTime());
                        
                        this.activeTimers.set(reminderId, timer);
                    }
                });
            }
        });
    }
    
    // Enviar lembrete de plano nutricional
    sendNutritionPlanReminder(plan, days) {
        const notification = {
            id: Date.now(),
            type: 'nutrition',
            title: 'Revisão do Plano Nutricional',
            message: `Hora de revisar o plano nutricional de ${plan.patientName}. Já se passaram ${days} dias.`,
            data: plan,
            timestamp: new Date().toISOString(),
            read: false
        };
        
        this.addNotification(notification);
        this.showPushNotification(notification);
    }
    
    // Agendar lembretes customizados
    scheduleCustomReminders() {
        this.reminders.forEach(reminder => {
            if (reminder.active && reminder.scheduledFor) {
                const reminderDate = new Date(reminder.scheduledFor);
                const now = new Date();
                
                if (reminderDate > now) {
                    const timer = setTimeout(() => {
                        this.sendCustomReminder(reminder);
                    }, reminderDate.getTime() - now.getTime());
                    
                    this.activeTimers.set(`custom_${reminder.id}`, timer);
                }
            }
        });
    }
    
    // Enviar lembrete customizado
    sendCustomReminder(reminder) {
        const notification = {
            id: Date.now(),
            type: 'custom',
            title: reminder.title,
            message: reminder.message,
            data: reminder,
            timestamp: new Date().toISOString(),
            read: false
        };
        
        this.addNotification(notification);
        this.showPushNotification(notification);
        
        // Marcar como enviado
        reminder.sent = true;
        this.saveReminders();
        
        // Reagendar se for recorrente
        if (reminder.recurring) {
            this.scheduleRecurringReminder(reminder);
        }
    }
    
    // Reagendar lembrete recorrente
    scheduleRecurringReminder(reminder) {
        const nextDate = new Date(reminder.scheduledFor);
        
        switch (reminder.recurringType) {
            case 'daily':
                nextDate.setDate(nextDate.getDate() + 1);
                break;
            case 'weekly':
                nextDate.setDate(nextDate.getDate() + 7);
                break;
            case 'monthly':
                nextDate.setMonth(nextDate.getMonth() + 1);
                break;
        }
        
        reminder.scheduledFor = nextDate.toISOString();
        reminder.sent = false;
        this.saveReminders();
        
        // Reagendar
        const now = new Date();
        if (nextDate > now) {
            const timer = setTimeout(() => {
                this.sendCustomReminder(reminder);
            }, nextDate.getTime() - now.getTime());
            
            this.activeTimers.set(`custom_${reminder.id}`, timer);
        }
    }
    
    // Adicionar notificação
    addNotification(notification) {
        let notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
        notifications.unshift(notification);
        
        // Manter apenas as últimas 100 notificações
        if (notifications.length > 100) {
            notifications = notifications.slice(0, 100);
        }
        
        localStorage.setItem('notifications', JSON.stringify(notifications));
        
        // Atualizar contador de notificações não lidas
        this.updateNotificationBadge();
    }
    
    // Mostrar notificação push
    showPushNotification(notification) {
        if ('serviceWorker' in navigator && 'PushManager' in window) {
            navigator.serviceWorker.ready.then(registration => {
                registration.showNotification(notification.title, {
                    body: notification.message,
                    icon: '/Site_nutricionista/icons/icon-192x192.png',
                    badge: '/Site_nutricionista/icons/icon-72x72.png',
                    vibrate: [200, 100, 200],
                    data: notification.data,
                    actions: [
                        {
                            action: 'view',
                            title: 'Ver Detalhes',
                            icon: '/Site_nutricionista/icons/icon-72x72.png'
                        },
                        {
                            action: 'dismiss',
                            title: 'Dispensar',
                            icon: '/Site_nutricionista/icons/icon-72x72.png'
                        }
                    ],
                    requireInteraction: true,
                    tag: `reminder-${notification.type}`
                });
            });
        }
        
        // Fallback para notificação do navegador
        if (Notification.permission === 'granted') {
            new Notification(notification.title, {
                body: notification.message,
                icon: '/Site_nutricionista/icons/icon-192x192.png'
            });
        }
    }
    
    // Enviar lembrete via WhatsApp
    sendWhatsAppReminder(appointment, message) {
        const phone = appointment.phone.replace(/\D/g, '');
        const whatsappMessage = encodeURIComponent(
            `${message}\n\n` +
            `📅 Data: ${appointment.date}\n` +
            `⏰ Horário: ${appointment.time}\n` +
            `📍 Serviço: ${appointment.service}\n\n` +
            `Em caso de dúvidas, entre em contato conosco.`
        );
        
        // Abrir WhatsApp Web (apenas para demonstração)
        console.log(`WhatsApp para ${phone}: ${whatsappMessage}`);
    }
    
    // Criar lembrete customizado
    createCustomReminder(data) {
        const reminder = {
            id: Date.now(),
            title: data.title,
            message: data.message,
            scheduledFor: data.scheduledFor,
            recurring: data.recurring || false,
            recurringType: data.recurringType || 'daily',
            active: true,
            sent: false,
            createdAt: new Date().toISOString()
        };
        
        this.reminders.push(reminder);
        this.saveReminders();
        this.scheduleCustomReminders();
        
        return reminder;
    }
    
    // Salvar lembretes
    saveReminders() {
        localStorage.setItem('reminders', JSON.stringify(this.reminders));
    }
    
    // Salvar configurações
    saveSettings() {
        localStorage.setItem('reminderSettings', JSON.stringify(this.settings));
    }
    
    // Verificar lembretes pendentes
    checkPendingReminders() {
        const now = new Date();
        
        // Verificar lembretes que deveriam ter sido enviados
        this.reminders.forEach(reminder => {
            if (reminder.active && !reminder.sent && reminder.scheduledFor) {
                const reminderDate = new Date(reminder.scheduledFor);
                if (reminderDate <= now) {
                    this.sendCustomReminder(reminder);
                }
            }
        });
    }
    
    // Iniciar verificador de lembretes (a cada minuto)
    startReminderChecker() {
        setInterval(() => {
            this.checkPendingReminders();
        }, 60000); // 1 minuto
    }
    
    // Atualizar badge de notificações
    updateNotificationBadge() {
        const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
        const unreadCount = notifications.filter(n => !n.read).length;
        
        const badge = document.querySelector('.nav-item[data-section="messages"] .badge');
        if (badge) {
            badge.textContent = unreadCount;
            badge.style.display = unreadCount > 0 ? 'block' : 'none';
        }
    }
    
    // Marcar notificação como lida
    markAsRead(notificationId) {
        const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
        const notification = notifications.find(n => n.id === notificationId);
        
        if (notification) {
            notification.read = true;
            localStorage.setItem('notifications', JSON.stringify(notifications));
            this.updateNotificationBadge();
        }
    }
    
    // Obter estatísticas de lembretes
    getStatistics() {
        const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
        const now = new Date();
        const last30Days = new Date(now.getTime() - (30 * 24 * 60 * 60 * 1000));
        
        const recent = notifications.filter(n => new Date(n.timestamp) > last30Days);
        
        return {
            total: notifications.length,
            recent: recent.length,
            unread: notifications.filter(n => !n.read).length,
            byType: {
                appointment: recent.filter(n => n.type === 'appointment').length,
                followup: recent.filter(n => n.type === 'followup').length,
                payment: recent.filter(n => n.type === 'payment').length,
                nutrition: recent.filter(n => n.type === 'nutrition').length,
                custom: recent.filter(n => n.type === 'custom').length
            }
        };
    }
    
    // Limpar notificações antigas
    cleanOldNotifications(days = 30) {
        const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - days);
        
        const filtered = notifications.filter(n => new Date(n.timestamp) > cutoffDate);
        localStorage.setItem('notifications', JSON.stringify(filtered));
        
        this.updateNotificationBadge();
        return notifications.length - filtered.length;
    }
}

// Inicializar sistema de lembretes
const reminderSystem = new ReminderSystem();

// Funções globais para uso no dashboard
function createReminder(data) {
    return reminderSystem.createCustomReminder(data);
}

function toggleReminderSetting(type, enabled) {
    reminderSystem.settings[type].enabled = enabled;
    reminderSystem.saveSettings();
    reminderSystem.scheduleAllReminders();
}

function sendTestReminder() {
    const testNotification = {
        id: Date.now(),
        type: 'test',
        title: 'Teste de Lembrete',
        message: 'Este é um lembrete de teste para verificar se o sistema está funcionando corretamente.',
        timestamp: new Date().toISOString(),
        read: false
    };
    
    reminderSystem.addNotification(testNotification);
    reminderSystem.showPushNotification(testNotification);
}

console.log('🔔 Sistema de Lembretes Automáticos inicializado!');
