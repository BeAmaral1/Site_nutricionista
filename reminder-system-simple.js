// Sistema de Lembretes Simples - Nutricionista
class ReminderSystem {
    constructor() {
        this.reminders = [];
        this.settings = this.getDefaultSettings();
        this.activeTimers = new Map();
        
        this.init();
    }
    
    getDefaultSettings() {
        return {
            appointmentReminders: {
                enabled: true,
                times: [24, 2, 0.5] // horas antes da consulta
            },
            emailNotifications: true,
            smsNotifications: false,
            pushNotifications: true
        };
    }
    
    init() {
        console.log('Reminder System initialized');
        this.loadReminders();
        this.startReminderCheck();
    }
    
    loadReminders() {
        // Carregar lembretes do localStorage de forma segura
        try {
            const stored = localStorage.getItem('reminders');
            if (stored) {
                this.reminders = JSON.parse(stored);
            }
        } catch (e) {
            console.warn('Error loading reminders:', e);
            this.reminders = [];
        }
    }
    
    saveReminders() {
        try {
            localStorage.setItem('reminders', JSON.stringify(this.reminders));
        } catch (e) {
            console.warn('Error saving reminders:', e);
        }
    }
    
    addReminder(appointment) {
        const reminder = {
            id: Date.now(),
            appointmentId: appointment.id,
            patientName: appointment.patientName,
            dateTime: appointment.dateTime,
            type: appointment.type || 'Consulta',
            status: 'active'
        };
        
        this.reminders.push(reminder);
        this.saveReminders();
        this.scheduleReminder(reminder);
        
        return reminder;
    }
    
    scheduleReminder(reminder) {
        const appointmentTime = new Date(reminder.dateTime);
        const now = new Date();
        
        this.settings.appointmentReminders.times.forEach(hours => {
            const reminderTime = new Date(appointmentTime.getTime() - (hours * 60 * 60 * 1000));
            
            if (reminderTime > now) {
                const timeoutId = setTimeout(() => {
                    this.sendReminder(reminder, hours);
                }, reminderTime.getTime() - now.getTime());
                
                this.activeTimers.set(`${reminder.id}-${hours}`, timeoutId);
            }
        });
    }
    
    sendReminder(reminder, hoursBeforeAppointment) {
        const message = this.formatReminderMessage(reminder, hoursBeforeAppointment);
        
        if (this.settings.pushNotifications) {
            this.showNotification(message);
        }
        
        if (this.settings.emailNotifications) {
            this.sendEmailReminder(reminder, message);
        }
        
        console.log('Reminder sent:', message);
    }
    
    formatReminderMessage(reminder, hours) {
        let timeText;
        if (hours >= 24) {
            timeText = `${hours / 24} dia(s)`;
        } else if (hours >= 1) {
            timeText = `${hours} hora(s)`;
        } else {
            timeText = `${hours * 60} minutos`;
        }
        
        return `Lembrete: Consulta com ${reminder.patientName} em ${timeText}`;
    }
    
    showNotification(message) {
        // Verificar se o navegador suporta notificações
        if ('Notification' in window) {
            if (Notification.permission === 'granted') {
                new Notification('NutriDash - Lembrete', {
                    body: message,
                    icon: '/favicon.ico'
                });
            } else if (Notification.permission !== 'denied') {
                Notification.requestPermission().then(permission => {
                    if (permission === 'granted') {
                        new Notification('NutriDash - Lembrete', {
                            body: message,
                            icon: '/favicon.ico'
                        });
                    }
                });
            }
        }
        
        // Fallback: mostrar toast
        if (typeof showToast === 'function') {
            showToast(message, 'info');
        }
    }
    
    sendEmailReminder(reminder, message) {
        // Placeholder para integração com serviço de email
        console.log('Email reminder would be sent:', message);
    }
    
    startReminderCheck() {
        // Verificar lembretes a cada minuto
        setInterval(() => {
            this.checkPendingReminders();
        }, 60000);
    }
    
    checkPendingReminders() {
        const now = new Date();
        
        this.reminders.forEach(reminder => {
            if (reminder.status === 'active') {
                const appointmentTime = new Date(reminder.dateTime);
                
                // Se a consulta já passou, marcar como concluída
                if (appointmentTime < now) {
                    reminder.status = 'completed';
                }
            }
        });
        
        this.saveReminders();
    }
    
    removeReminder(reminderId) {
        // Cancelar timers ativos
        this.activeTimers.forEach((timerId, key) => {
            if (key.startsWith(reminderId + '-')) {
                clearTimeout(timerId);
                this.activeTimers.delete(key);
            }
        });
        
        // Remover da lista
        this.reminders = this.reminders.filter(r => r.id !== reminderId);
        this.saveReminders();
    }
    
    updateSettings(newSettings) {
        this.settings = { ...this.settings, ...newSettings };
        
        try {
            localStorage.setItem('reminderSettings', JSON.stringify(this.settings));
        } catch (e) {
            console.warn('Error saving settings:', e);
        }
    }
    
    getActiveReminders() {
        return this.reminders.filter(r => r.status === 'active');
    }
}

// Inicializar sistema de lembretes
document.addEventListener('DOMContentLoaded', function() {
    if (typeof window.reminderSystem === 'undefined') {
        window.reminderSystem = new ReminderSystem();
    }
});

// Exportar para uso global
window.ReminderSystem = ReminderSystem;
