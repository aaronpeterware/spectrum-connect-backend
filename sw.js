// Spectrum Connect Service Worker
const CACHE_NAME = 'spectrum-connect-v1';
const FONTS_CACHE_NAME = 'spectrum-connect-fonts-v1';
const OFFLINE_URL = '/offline.html';

// Google Fonts domains to cache
const GOOGLE_FONTS_DOMAINS = [
  'fonts.googleapis.com',
  'fonts.gstatic.com'
];

// Assets to cache on install
const PRECACHE_ASSETS = [
  '/',
  '/offline.html',
  '/dashboard/',
  '/dashboard/index.html',
  '/dashboard/learning.html',
  '/dashboard/community.html',
  '/dashboard/messages.html',
  '/dashboard/companion.html',
  '/dashboard/login.html',
  '/dashboard/settings.html',
  '/dashboard/profile.html',
  '/dashboard/help.html',
  '/dashboard/billing.html',
  '/dashboard/checkout.html',
  '/dashboard/onboarding.html',
  '/dashboard/reset-password.html',
  '/dashboard/stats.html',
  '/dashboard/calendar.html',
  '/dashboard/downloads.html',
  '/dashboard/lessons/listening-2.html',
  '/dashboard/lessons/writing-2.html',
  '/dashboard/css/mobile.css',
  '/dashboard/js/mobile.js',
  '/manifest.json'
];

// Install event - precache assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(PRECACHE_ASSETS);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  const currentCaches = [CACHE_NAME, FONTS_CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames
          .filter(cacheName => !currentCaches.includes(cacheName))
          .map(cacheName => caches.delete(cacheName))
      );
    }).then(() => self.clients.claim())
  );
});

// Check if URL is a Google Fonts request
function isGoogleFontsRequest(url) {
  return GOOGLE_FONTS_DOMAINS.some(domain => url.includes(domain));
}

// Handle Google Fonts with cache-first strategy
function handleGoogleFonts(event) {
  event.respondWith(
    caches.match(event.request)
      .then(cachedResponse => {
        if (cachedResponse) {
          return cachedResponse;
        }

        return fetch(event.request)
          .then(response => {
            if (response.ok) {
              const responseClone = response.clone();
              caches.open(FONTS_CACHE_NAME)
                .then(cache => cache.put(event.request, responseClone));
            }
            return response;
          })
          .catch(err => {
            console.error('Failed to fetch Google Font:', err);
          });
      })
  );
}

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', event => {
  // Handle Google Fonts requests with cache-first strategy
  if (isGoogleFontsRequest(event.request.url)) {
    return handleGoogleFonts(event);
  }

  // Skip other cross-origin requests
  if (!event.request.url.startsWith(self.location.origin)) {
    return;
  }

  // Skip API requests
  if (event.request.url.includes('/api/')) {
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then(cachedResponse => {
        if (cachedResponse) {
          // Return cached version and update cache in background
          event.waitUntil(
            fetch(event.request)
              .then(response => {
                if (response.ok) {
                  const responseClone = response.clone();
                  caches.open(CACHE_NAME)
                    .then(cache => cache.put(event.request, responseClone));
                }
              })
              .catch(err => {
                // Background cache update failed - likely offline
                if (err.name !== 'TypeError') {
                  console.error('Background cache update failed:', err);
                }
              })
          );
          return cachedResponse;
        }

        // Not in cache - fetch from network
        return fetch(event.request)
          .then(response => {
            // Cache successful responses
            if (response.ok && event.request.method === 'GET') {
              const responseClone = response.clone();
              caches.open(CACHE_NAME)
                .then(cache => cache.put(event.request, responseClone));
            }
            return response;
          })
          .catch(err => {
            // Offline fallback for navigation requests
            if (event.request.mode === 'navigate') {
              return caches.match(OFFLINE_URL);
            }
            // Log non-network errors for debugging
            if (err.name !== 'TypeError') {
              console.error('Fetch failed:', err);
            }
          });
      })
  );
});

// Background sync for offline actions
self.addEventListener('sync', event => {
  if (event.tag === 'sync-messages') {
    event.waitUntil(syncMessages());
  }
});

async function syncMessages() {
  // Sync any pending messages when back online
  const pendingMessages = await getFromIndexedDB('pendingMessages');
  for (const msg of pendingMessages) {
    try {
      await fetch('/api/messages', {
        method: 'POST',
        body: JSON.stringify(msg)
      });
      await removeFromIndexedDB('pendingMessages', msg.id);
    } catch (err) {
      console.error('Failed to sync message:', err);
    }
  }
}

// Push notifications
self.addEventListener('push', event => {
  const data = event.data?.json() || {};

  const options = {
    body: data.body || 'You have a new notification',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/badge-72x72.png',
    vibrate: [100, 50, 100],
    data: {
      url: data.url || '/dashboard/'
    },
    actions: [
      { action: 'open', title: 'Open' },
      { action: 'close', title: 'Dismiss' }
    ]
  };

  event.waitUntil(
    self.registration.showNotification(data.title || 'Spectrum Connect', options)
  );
});

// Notification click handler
self.addEventListener('notificationclick', event => {
  event.notification.close();

  if (event.action === 'close') return;

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true })
      .then(clientList => {
        const url = event.notification.data?.url || '/dashboard/';

        // Check if a window is already open
        for (const client of clientList) {
          if (client.url.includes('/dashboard/') && 'focus' in client) {
            client.navigate(url);
            return client.focus();
          }
        }

        // Open new window
        if (clients.openWindow) {
          return clients.openWindow(url);
        }
      })
  );
});

// IndexedDB configuration
const DB_NAME = 'spectrum-connect-db';
const DB_VERSION = 1;

// Open IndexedDB connection
function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => {
      console.error('Failed to open IndexedDB:', request.error);
      reject(request.error);
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onupgradeneeded = (event) => {
      const db = event.target.result;

      // Create object stores if they don't exist
      if (!db.objectStoreNames.contains('pendingMessages')) {
        db.createObjectStore('pendingMessages', { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains('offlineData')) {
        db.createObjectStore('offlineData', { keyPath: 'id' });
      }
    };
  });
}

// Get all items from an IndexedDB store
async function getFromIndexedDB(storeName) {
  try {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.getAll();

      request.onerror = () => {
        console.error('Failed to get from IndexedDB:', request.error);
        reject(request.error);
      };

      request.onsuccess = () => {
        resolve(request.result || []);
      };

      transaction.oncomplete = () => {
        db.close();
      };
    });
  } catch (err) {
    console.error('IndexedDB getFromIndexedDB error:', err);
    return [];
  }
}

// Remove an item from an IndexedDB store by ID
async function removeFromIndexedDB(storeName, id) {
  try {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.delete(id);

      request.onerror = () => {
        console.error('Failed to remove from IndexedDB:', request.error);
        reject(request.error);
      };

      request.onsuccess = () => {
        resolve(true);
      };

      transaction.oncomplete = () => {
        db.close();
      };
    });
  } catch (err) {
    console.error('IndexedDB removeFromIndexedDB error:', err);
    return false;
  }
}
