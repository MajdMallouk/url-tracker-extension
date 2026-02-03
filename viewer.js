document.addEventListener('DOMContentLoaded', function() {
  const urlList = document.getElementById('urlList');
  const urlCount = document.getElementById('urlCount');
  const exportBtn = document.getElementById('exportBtn');

  // Load all URLs from database
  loadUrls();

  exportBtn.addEventListener('click', exportToCSV);

  function loadUrls() {
    chrome.runtime.sendMessage({ action: 'getAllUrls' }, function(response) {
      if (response.success && response.data) {
        displayUrls(response.data);
      } else {
        showEmptyState();
      }
    });
  }

  function displayUrls(urls) {
    if (urls.length === 0) {
      showEmptyState();
      return;
    }

    urlCount.textContent = `${urls.length} tracked URL${urls.length !== 1 ? 's' : ''}`;

    // Sort by date added (newest first)
    urls.sort((a, b) => new Date(b.date_added) - new Date(a.date_added));

    urlList.innerHTML = urls.map(item => `
      <div class="url-item">
        <div class="url-title">${escapeHtml(item.title)}</div>
        <a href="${escapeHtml(item.url)}" class="url-link" target="_blank">${escapeHtml(item.url)}</a>
        <div class="url-date">Added: ${formatDate(item.date_added)}</div>
      </div>
    `).join('');
  }

  function showEmptyState() {
    urlCount.textContent = '0 tracked URLs';
    urlList.innerHTML = `
      <div class="empty-state">
        <div class="icon">📭</div>
        <h2>No URLs tracked yet</h2>
        <p>Start tracking URLs by clicking the extension icon on any page!</p>
      </div>
    `;
  }

  function exportToCSV() {
    chrome.runtime.sendMessage({ action: 'getAllUrls' }, function(response) {
      if (response.success && response.data && response.data.length > 0) {
        const urls = response.data;
        
        // Create CSV content
        const headers = ['URL', 'Title', 'Date Added'];
        const csvContent = [
          headers.join(','),
          ...urls.map(item => [
            `"${item.url.replace(/"/g, '""')}"`,
            `"${item.title.replace(/"/g, '""')}"`,
            `"${new Date(item.date_added).toLocaleString()}"`
          ].join(','))
        ].join('\n');

        // Create download link
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `url-tracker-export-${Date.now()}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      } else {
        alert('No URLs to export!');
      }
    });
  }

  function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' at ' + date.toLocaleTimeString();
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
});
