document.addEventListener('DOMContentLoaded', function() {
  const addButton = document.getElementById('addUrl');
  const statusDiv = document.getElementById('status');
  const urlDisplay = document.getElementById('urlDisplay');

  // Get current tab URL and title
  chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
    const currentUrl = tabs[0].url;
    const pageTitle = tabs[0].title;
    
    urlDisplay.textContent = currentUrl;

    // Check if URL is already tracked
    chrome.runtime.sendMessage(
      { action: 'checkUrl', url: currentUrl },
      function(response) {
        if (response.exists) {
          addButton.textContent = 'Already Tracked';
          addButton.disabled = true;
          statusDiv.textContent = 'This URL is already in your list';
          statusDiv.className = 'info';
        }
      }
    );
  });

  addButton.addEventListener('click', function() {
    chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
      const currentUrl = tabs[0].url;
      const pageTitle = tabs[0].title;

      // Add URL to database
      chrome.runtime.sendMessage(
        { 
          action: 'addUrl', 
          url: currentUrl,
          title: pageTitle
        },
        function(response) {
          if (response.success) {
            statusDiv.textContent = 'URL added successfully!';
            statusDiv.className = 'success';
            addButton.textContent = 'Already Tracked';
            addButton.disabled = true;
            
            // Show added date
            const date = new Date(response.data.date_added);
            statusDiv.textContent += ` (${date.toLocaleDateString()})`;
          } else {
            statusDiv.textContent = 'Error: ' + response.error;
            statusDiv.className = 'error';
          }
        }
      );
    });
  });
});
