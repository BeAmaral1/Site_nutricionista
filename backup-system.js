// Sistema de Backup e Exportação de Dados - Nutricionista
class BackupSystem {
    constructor() {
        this.version = '1.0.0';
        this.lastBackup = localStorage.getItem('lastBackup');
        this.autoBackupEnabled = localStorage.getItem('autoBackupEnabled') === 'true';
        this.backupInterval = 24 * 60 * 60 * 1000; // 24 horas
        
        this.init();
    }
    
    init() {
        // Configurar backup automático se habilitado
        if (this.autoBackupEnabled) {
            this.scheduleAutoBackup();
        }
        
        // Verificar se precisa fazer backup
        this.checkBackupNeeded();
    }
    
    // Coletar todos os dados do sistema
    collectAllData() {
        const data = {
            metadata: {
                version: this.version,
                timestamp: new Date().toISOString(),
                userAgent: navigator.userAgent,
                url: window.location.href
            },
            patients: JSON.parse(localStorage.getItem('patients') || '[]'),
            appointments: JSON.parse(localStorage.getItem('appointments') || '[]'),
            nutritionPlans: JSON.parse(localStorage.getItem('nutritionPlans') || '[]'),
            transactions: JSON.parse(localStorage.getItem('transactions') || '[]'),
            contacts: JSON.parse(localStorage.getItem('contacts') || '[]'),
            bmiCalculations: JSON.parse(localStorage.getItem('bmiCalculations') || '[]'),
            settings: JSON.parse(localStorage.getItem('dashboardSettings') || '{}'),
            customization: JSON.parse(localStorage.getItem('siteCustomization') || '{}'),
            offlineData: JSON.parse(localStorage.getItem('offlineData') || '{}'),
            statistics: this.generateStatistics()
        };
        
        return data;
    }
    
    // Gerar estatísticas dos dados
    generateStatistics() {
        const patients = JSON.parse(localStorage.getItem('patients') || '[]');
        const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
        const transactions = JSON.parse(localStorage.getItem('transactions') || '[]');
        
        return {
            totalPatients: patients.length,
            totalAppointments: appointments.length,
            totalTransactions: transactions.length,
            totalRevenue: transactions.reduce((sum, t) => sum + (t.amount || 0), 0),
            lastActivity: new Date().toISOString(),
            dataSize: JSON.stringify(this.collectAllData()).length
        };
    }
    
    // Criar backup completo
    createBackup(format = 'json') {
        try {
            const data = this.collectAllData();
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
            
            let content, filename, mimeType;
            
            switch (format.toLowerCase()) {
                case 'json':
                    content = JSON.stringify(data, null, 2);
                    filename = `nutricionista-backup-${timestamp}.json`;
                    mimeType = 'application/json';
                    break;
                    
                case 'csv':
                    content = this.convertToCSV(data);
                    filename = `nutricionista-backup-${timestamp}.csv`;
                    mimeType = 'text/csv';
                    break;
                    
                case 'xml':
                    content = this.convertToXML(data);
                    filename = `nutricionista-backup-${timestamp}.xml`;
                    mimeType = 'application/xml';
                    break;
                    
                default:
                    throw new Error('Formato não suportado');
            }
            
            this.downloadFile(content, filename, mimeType);
            
            // Atualizar último backup
            localStorage.setItem('lastBackup', new Date().toISOString());
            
            this.showNotification('Backup criado com sucesso!', `Arquivo: ${filename}`, 'success');
            
            return true;
        } catch (error) {
            console.error('Erro ao criar backup:', error);
            this.showNotification('Erro ao criar backup', error.message, 'error');
            return false;
        }
    }
    
    // Converter dados para CSV
    convertToCSV(data) {
        let csv = '';
        
        // Pacientes
        if (data.patients.length > 0) {
            csv += 'PACIENTES\n';
            csv += 'Nome,Email,Telefone,Data Nascimento,Objetivo,Data Cadastro\n';
            data.patients.forEach(patient => {
                csv += `"${patient.name}","${patient.email}","${patient.phone}","${patient.birthDate}","${patient.goal}","${patient.createdAt}"\n`;
            });
            csv += '\n';
        }
        
        // Consultas
        if (data.appointments.length > 0) {
            csv += 'CONSULTAS\n';
            csv += 'Serviço,Data,Horário,Nome,Email,Telefone,Status,Preço\n';
            data.appointments.forEach(apt => {
                csv += `"${apt.service}","${apt.date}","${apt.time}","${apt.name}","${apt.email}","${apt.phone}","${apt.status}","${apt.price}"\n`;
            });
            csv += '\n';
        }
        
        // Transações
        if (data.transactions.length > 0) {
            csv += 'TRANSAÇÕES\n';
            csv += 'Tipo,Categoria,Valor,Descrição,Data\n';
            data.transactions.forEach(trans => {
                csv += `"${trans.type}","${trans.category}","${trans.amount}","${trans.description}","${trans.date}"\n`;
            });
        }
        
        return csv;
    }
    
    // Converter dados para XML
    convertToXML(data) {
        let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
        xml += '<backup>\n';
        xml += `  <metadata>\n`;
        xml += `    <version>${data.metadata.version}</version>\n`;
        xml += `    <timestamp>${data.metadata.timestamp}</timestamp>\n`;
        xml += `  </metadata>\n`;
        
        // Pacientes
        xml += '  <patients>\n';
        data.patients.forEach(patient => {
            xml += '    <patient>\n';
            Object.keys(patient).forEach(key => {
                xml += `      <${key}>${this.escapeXML(patient[key])}</${key}>\n`;
            });
            xml += '    </patient>\n';
        });
        xml += '  </patients>\n';
        
        // Consultas
        xml += '  <appointments>\n';
        data.appointments.forEach(apt => {
            xml += '    <appointment>\n';
            Object.keys(apt).forEach(key => {
                xml += `      <${key}>${this.escapeXML(apt[key])}</${key}>\n`;
            });
            xml += '    </appointment>\n';
        });
        xml += '  </appointments>\n';
        
        xml += '</backup>';
        return xml;
    }
    
    // Escapar caracteres XML
    escapeXML(str) {
        if (typeof str !== 'string') return str;
        return str.replace(/[<>&'"]/g, function (c) {
            switch (c) {
                case '<': return '&lt;';
                case '>': return '&gt;';
                case '&': return '&amp;';
                case "'": return '&apos;';
                case '"': return '&quot;';
            }
        });
    }
    
    // Download de arquivo
    downloadFile(content, filename, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        link.style.display = 'none';
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        URL.revokeObjectURL(url);
    }
    
    // Restaurar backup
    async restoreBackup(file) {
        try {
            const content = await this.readFile(file);
            let data;
            
            if (file.name.endsWith('.json')) {
                data = JSON.parse(content);
            } else {
                throw new Error('Formato de arquivo não suportado para restauração');
            }
            
            // Validar estrutura do backup
            if (!this.validateBackup(data)) {
                throw new Error('Arquivo de backup inválido');
            }
            
            // Confirmar restauração
            const confirmed = confirm(
                `Deseja restaurar o backup de ${new Date(data.metadata.timestamp).toLocaleString()}?\n\n` +
                `Isso substituirá todos os dados atuais!\n\n` +
                `Pacientes: ${data.patients.length}\n` +
                `Consultas: ${data.appointments.length}\n` +
                `Transações: ${data.transactions.length}`
            );
            
            if (!confirmed) return false;
            
            // Criar backup dos dados atuais antes de restaurar
            this.createBackup('json');
            
            // Restaurar dados
            Object.keys(data).forEach(key => {
                if (key !== 'metadata' && key !== 'statistics') {
                    localStorage.setItem(key, JSON.stringify(data[key]));
                }
            });
            
            this.showNotification('Backup restaurado com sucesso!', 'A página será recarregada', 'success');
            
            // Recarregar página após 2 segundos
            setTimeout(() => {
                window.location.reload();
            }, 2000);
            
            return true;
        } catch (error) {
            console.error('Erro ao restaurar backup:', error);
            this.showNotification('Erro ao restaurar backup', error.message, 'error');
            return false;
        }
    }
    
    // Ler arquivo
    readFile(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = e => resolve(e.target.result);
            reader.onerror = e => reject(e);
            reader.readAsText(file);
        });
    }
    
    // Validar backup
    validateBackup(data) {
        return data.metadata && 
               data.metadata.version && 
               data.metadata.timestamp &&
               Array.isArray(data.patients) &&
               Array.isArray(data.appointments);
    }
    
    // Backup automático
    scheduleAutoBackup() {
        setInterval(() => {
            this.createBackup('json');
        }, this.backupInterval);
    }
    
    // Verificar se precisa fazer backup
    checkBackupNeeded() {
        if (!this.lastBackup) return;
        
        const lastBackupDate = new Date(this.lastBackup);
        const now = new Date();
        const timeDiff = now - lastBackupDate;
        
        if (timeDiff > this.backupInterval) {
            this.showBackupReminder();
        }
    }
    
    // Mostrar lembrete de backup
    showBackupReminder() {
        const reminder = document.createElement('div');
        reminder.className = 'backup-reminder';
        reminder.innerHTML = `
            <div class="backup-reminder-content">
                <i class="fas fa-exclamation-triangle"></i>
                <div>
                    <h4>Backup Recomendado</h4>
                    <p>Faz mais de 24h desde o último backup. Recomendamos fazer um backup dos seus dados.</p>
                </div>
                <div class="backup-reminder-actions">
                    <button onclick="backupSystem.createBackup('json')" class="btn-backup-now">Fazer Backup</button>
                    <button onclick="this.parentElement.parentElement.parentElement.remove()" class="btn-backup-later">Mais Tarde</button>
                </div>
            </div>
        `;
        
        reminder.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #fff3cd;
            border: 1px solid #ffeaa7;
            border-radius: 10px;
            padding: 15px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
            z-index: 1000;
            max-width: 350px;
            animation: slideInRight 0.3s ease;
        `;
        
        document.body.appendChild(reminder);
        
        // Remover após 30 segundos
        setTimeout(() => {
            if (reminder.parentNode) {
                reminder.remove();
            }
        }, 30000);
    }
    
    // Mostrar notificação
    showNotification(title, message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `backup-notification ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
                <div>
                    <h4>${title}</h4>
                    <p>${message}</p>
                </div>
                <button onclick="this.parentElement.parentElement.remove()" class="notification-close">&times;</button>
            </div>
        `;
        
        const colors = {
            success: '#d4edda',
            error: '#f8d7da',
            info: '#d1ecf1'
        };
        
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: ${colors[type]};
            border-radius: 10px;
            padding: 15px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
            z-index: 1000;
            max-width: 350px;
            animation: slideInRight 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Remover após 5 segundos
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }
    
    // Exportar dados específicos
    exportData(dataType, format = 'json') {
        const allData = this.collectAllData();
        const specificData = {
            metadata: allData.metadata,
            [dataType]: allData[dataType] || []
        };
        
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        let content, filename, mimeType;
        
        switch (format.toLowerCase()) {
            case 'json':
                content = JSON.stringify(specificData, null, 2);
                filename = `${dataType}-${timestamp}.json`;
                mimeType = 'application/json';
                break;
                
            case 'csv':
                content = this.convertToCSV(specificData);
                filename = `${dataType}-${timestamp}.csv`;
                mimeType = 'text/csv';
                break;
        }
        
        this.downloadFile(content, filename, mimeType);
        this.showNotification('Dados exportados!', `Arquivo: ${filename}`, 'success');
    }
    
    // Limpar dados antigos
    cleanOldData(days = 90) {
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - days);
        
        let cleaned = 0;
        
        // Limpar consultas antigas
        const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
        const filteredAppointments = appointments.filter(apt => {
            const aptDate = new Date(apt.date);
            return aptDate > cutoffDate;
        });
        
        if (filteredAppointments.length < appointments.length) {
            localStorage.setItem('appointments', JSON.stringify(filteredAppointments));
            cleaned += appointments.length - filteredAppointments.length;
        }
        
        // Limpar cálculos de IMC antigos
        const bmiCalculations = JSON.parse(localStorage.getItem('bmiCalculations') || '[]');
        const filteredBMI = bmiCalculations.filter(calc => {
            const calcDate = new Date(calc.date);
            return calcDate > cutoffDate;
        });
        
        if (filteredBMI.length < bmiCalculations.length) {
            localStorage.setItem('bmiCalculations', JSON.stringify(filteredBMI));
            cleaned += bmiCalculations.length - filteredBMI.length;
        }
        
        if (cleaned > 0) {
            this.showNotification('Limpeza concluída!', `${cleaned} registros antigos removidos`, 'success');
        } else {
            this.showNotification('Nenhum dado antigo encontrado', 'Seus dados estão atualizados', 'info');
        }
    }
}

// Inicializar sistema de backup
const backupSystem = new BackupSystem();

// Adicionar estilos CSS
const backupStyles = `
    .backup-reminder-content {
        display: flex;
        align-items: center;
        gap: 15px;
    }
    
    .backup-reminder-content i {
        font-size: 24px;
        color: #856404;
    }
    
    .backup-reminder-actions {
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-width: 100px;
    }
    
    .btn-backup-now {
        background: #ffc107;
        color: #212529;
        border: none;
        padding: 8px 16px;
        border-radius: 5px;
        cursor: pointer;
        font-weight: 500;
    }
    
    .btn-backup-later {
        background: transparent;
        color: #856404;
        border: 1px solid #856404;
        padding: 6px 16px;
        border-radius: 5px;
        cursor: pointer;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 15px;
    }
    
    .notification-close {
        background: none;
        border: none;
        font-size: 18px;
        cursor: pointer;
        padding: 5px;
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;

const backupStyleSheet = document.createElement('style');
backupStyleSheet.textContent = backupStyles;
document.head.appendChild(backupStyleSheet);
