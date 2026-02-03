// Service worker for handling database operations
let db = null;

// Initialize database when extension loads
chrome.runtime.onInstalled.addListener(() => {
  initDatabase();
});

chrome.runtime.onStartup.addListener(() => {
  initDatabase();
});

async function initDatabase() {
  try {
    // Open or create database
    db = await openDatabase();
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Failed to initialize database:', error);
  }
}

async function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('URLTrackerDB', 1);
    
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      
      // Create object store if it doesn't exist
      if (!db.objectStoreNames.contains('tracked_urls')) {
        const objectStore = db.createObjectStore('tracked_urls', { keyPath: 'url' });
        objectStore.createIndex('date_added', 'date_added', { unique: false });
        objectStore.createIndex('title', 'title', { unique: false });
      }
    };
  });
}

// Listen for messages from popup and content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'addUrl') {
    addUrlToDatabase(request.url, request.title)
      .then(result => sendResponse({ success: true, data: result }))
      .catch(error => sendResponse({ success: false, error: error.message }));
    return true; // Keep channel open for async response
  }
  
  if (request.action === 'checkUrl') {
    checkUrlInDatabase(request.url)
      .then(exists => sendResponse({ exists: exists }))
      .catch(error => sendResponse({ exists: false, error: error.message }));
    return true;
  }
  
  if (request.action === 'getUrl') {
    getUrlFromDatabase(request.url)
      .then(data => sendResponse({ success: true, data: data }))
      .catch(error => sendResponse({ success: false, error: error.message }));
    return true;
  }

  if (request.action === 'getAllUrls') {
    getAllUrls()
      .then(urls => sendResponse({ success: true, data: urls }))
      .catch(error => sendResponse({ success: false, error: error.message }));
    return true;
  }
});

async function addUrlToDatabase(url, title) {
  const db = await openDatabase();
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['tracked_urls'], 'readwrite');
    const objectStore = transaction.objectStore('tracked_urls');
    
    const data = {
      url: url,
      title: title,
      date_added: new Date().toISOString()
    };
    
    const request = objectStore.add(data);
    
    request.onsuccess = () => resolve(data);
    request.onerror = () => reject(request.error);
  });
}

async function checkUrlInDatabase(url) {
  const db = await openDatabase();
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['tracked_urls'], 'readonly');
    const objectStore = transaction.objectStore('tracked_urls');
    const request = objectStore.get(url);
    
    request.onsuccess = () => resolve(request.result !== undefined);
    request.onerror = () => reject(request.error);
  });
}

async function getUrlFromDatabase(url) {
  const db = await openDatabase();
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['tracked_urls'], 'readonly');
    const objectStore = transaction.objectStore('tracked_urls');
    const request = objectStore.get(url);
    
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function getAllUrls() {
  const db = await openDatabase();
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(['tracked_urls'], 'readonly');
    const objectStore = transaction.objectStore('tracked_urls');
    const request = objectStore.getAll();
    
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
