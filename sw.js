// Service Worker para PWA - Nutricionista
const CACHE_NAME = 'nutri-app-v2';
const urlsToCache = [
    '/Site_nutricionista/',
    '/Site_nutricionista/index.html',
    '/Site_nutricionista/dashboard.html',
    '/Site_nutricionista/admin.html',
    '/Site_nutricionista/styles.css',
    '/Site_nutricionista/dashboard-styles.css',
    '/Site_nutricionista/admin-styles.css',
    '/Site_nutricionista/script.js',
    '/Site_nutricionista/dashboard-script.js',
    '/Site_nutricionista/admin-script.js',
    '/Site_nutricionista/manifest.json',
    'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css',
    'https://cdn.jsdelivr.net/npm/chart.js'
];

// Instalar Service Worker
self.addEventListener('install', event => {
    console.log('Service Worker: Instalando...');
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Service Worker: Cache aberto');
                return cache.addAll(urlsToCache);
            })
            .catch(error => {
                console.error('Service Worker: Erro ao cachear:', error);
            })
    );
    self.skipWaiting();
});

// Ativar Service Worker
self.addEventListener('activate', event => {
    console.log('Service Worker: Ativando...');
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Service Worker: Removendo cache antigo:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    self.clients.claim();
});

// Interceptar requisições - Cache First Strategy
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                if (response) {
                    return response;
                }
                
                return fetch(event.request)
                    .then(response => {
                        if (!response || response.status !== 200 || response.type !== 'basic') {
                            return response;
                        }
                        
                        const responseToCache = response.clone();
                        
                        caches.open(CACHE_NAME)
                            .then(cache => {
                                cache.put(event.request, responseToCache);
                            });
                        
                        return response;
                    });
            })
            .catch(() => {
                if (event.request.destination === 'document') {
                    return caches.match('/Site_nutricionista/index.html');
                }
            })
    );
});

// Push Notifications
self.addEventListener('push', event => {
    console.log('Service Worker: Push recebido');
    
    const options = {
        body: event.data ? event.data.text() : 'Nova notificação do seu nutricionista!',
        icon: '/Site_nutricionista/icons/icon-192x192.png',
        badge: '/Site_nutricionista/icons/icon-72x72.png',
        vibrate: [200, 100, 200],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: 1
        },
        actions: [
            {
                action: 'explore',
                title: 'Ver Detalhes',
                icon: '/Site_nutricionista/icons/icon-72x72.png'
            },
            {
                action: 'close',
                title: 'Fechar',
                icon: '/Site_nutricionista/icons/icon-72x72.png'
            }
        ],
        requireInteraction: true,
        tag: 'nutri-notification'
    };
    
    event.waitUntil(
        self.registration.showNotification('Dra. Ana Silva - Nutricionista', options)
    );
});

// Clique na notificação
self.addEventListener('notificationclick', event => {
    console.log('Service Worker: Clique na notificação');
    
    event.notification.close();
    
    if (event.action === 'explore') {
        event.waitUntil(
            clients.openWindow('/Site_nutricionista/dashboard.html')
        );
    } else if (event.action === 'close') {
        event.notification.close();
    } else {
        event.waitUntil(
            clients.openWindow('/Site_nutricionista/')
        );
    }
});

// Background Sync
self.addEventListener('sync', event => {
    console.log('Service Worker: Background sync');
    
    if (event.tag === 'background-sync') {
        event.waitUntil(syncOfflineData());
    }
});

function syncOfflineData() {
    return new Promise((resolve) => {
        console.log('Sincronizando dados offline...');
        resolve();
    });
}

// Mensagens do cliente
self.addEventListener('message', event => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    self.clients.claim();
});

// Background sync for form submissions
self.addEventListener('sync', (event) => {
    if (event.tag === 'contact-form') {
        event.waitUntil(syncContactForm());
    }
});

async function syncContactForm() {
    try {
        // Get pending form submissions from IndexedDB
        const db = await openDB();
        const tx = db.transaction(['forms'], 'readonly');
        const store = tx.objectStore('forms');
        const forms = await store.getAll();
        
        for (const form of forms) {
            try {
                // Attempt to submit form
                await fetch('/submit-form', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(form.data)
                });
                
                // Remove from IndexedDB on success
                const deleteTx = db.transaction(['forms'], 'readwrite');
                const deleteStore = deleteTx.objectStore('forms');
                await deleteStore.delete(form.id);
                
                console.log('Form submitted successfully');
            } catch (error) {
                console.log('Form submission failed, will retry later');
            }
        }
    } catch (error) {
        console.error('Sync failed:', error);
    }
}

function openDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open('NutricionistaDB', 1);
        
        request.onerror = () => reject(request.error);
        request.onsuccess = () => resolve(request.result);
        
        request.onupgradeneeded = (event) => {
            const db = event.target.result;
            if (!db.objectStoreNames.contains('forms')) {
                db.createObjectStore('forms', { keyPath: 'id', autoIncrement: true });
            }
        };
    });
}

// Push notifications
self.addEventListener('push', (event) => {
    const options = {
        body: event.data ? event.data.text() : 'Nova mensagem da Dra. Ana Silva',
        icon: '/icon-192x192.png',
        badge: '/badge-72x72.png',
        vibrate: [100, 50, 100],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: 1
        },
        actions: [
            {
                action: 'explore',
                title: 'Ver detalhes',
                icon: '/icon-explore.png'
            },
            {
                action: 'close',
                title: 'Fechar',
                icon: '/icon-close.png'
            }
        ]
    };
    
    event.waitUntil(
        self.registration.showNotification('Dra. Ana Silva - Nutricionista', options)
    );
});

// Notification click
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    
    if (event.action === 'explore') {
        event.waitUntil(
            clients.openWindow('/')
        );
    }
});

// Message from main thread
self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

console.log('Service Worker loaded successfully');
