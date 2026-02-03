// Check if current URL is tracked when page loads
const currentUrl = window.location.href;

chrome.runtime.sendMessage(
  { action: 'getUrl', url: currentUrl },
  function(response) {
    if (response.success && response.data) {
      showGreeting(response.data);
    }
  }
);

function showGreeting(urlData) {
  // Create backdrop
  const backdrop = document.createElement('div');
  backdrop.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    z-index: 999998;
    animation: fadeIn 0.3s ease-out;
  `;

  // Create modal
  const modal = document.createElement('div');
  modal.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 40px 50px;
    border-radius: 15px;
    box-shadow: 0 20px 60px rgba(0,0,0,0.4);
    z-index: 999999;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
    min-width: 400px;
    animation: popIn 0.3s ease-out;
  `;
  
  modal.innerHTML = `
    <div style="position: relative;">
      <button id="closeGreeting" style="
        position: absolute;
        top: -20px;
        right: -20px;
        background: rgba(255, 255, 255, 0.2);
        border: none;
        color: white;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        cursor: pointer;
        font-size: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s;
        font-weight: bold;
      " onmouseover="this.style.background='rgba(255, 255, 255, 0.3)'; this.style.transform='scale(1.1)'" onmouseout="this.style.background='rgba(255, 255, 255, 0.2)'; this.style.transform='scale(1)'">
        ×
      </button>
      <div style="text-align: center;">
        <div style="font-size: 48px; margin-bottom: 20px;">👋</div>
        <div style="font-size: 24px; font-weight: 600; margin-bottom: 10px;">Hello again!</div>
        <div style="font-size: 16px; opacity: 0.9; margin-bottom: 15px;">Welcome back to this page!</div>
        <div style="background: rgba(255, 255, 255, 0.15); padding: 15px; border-radius: 8px; margin-top: 20px;">
          <div style="font-size: 14px; opacity: 0.8; margin-bottom: 8px;">Page Title:</div>
          <div style="font-size: 15px; font-weight: 500; margin-bottom: 12px;">${urlData.title}</div>
          <div style="font-size: 14px; opacity: 0.8; margin-bottom: 8px;">First Added:</div>
          <div style="font-size: 15px; font-weight: 500;">${new Date(urlData.date_added).toLocaleDateString()} at ${new Date(urlData.date_added).toLocaleTimeString()}</div>
        </div>
      </div>
    </div>
  `;

  // Add animation styles
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
    @keyframes popIn {
      from {
        transform: translate(-50%, -50%) scale(0.7);
        opacity: 0;
      }
      to {
        transform: translate(-50%, -50%) scale(1);
        opacity: 1;
      }
    }
    @keyframes fadeOut {
      from {
        opacity: 1;
      }
      to {
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);

  document.body.appendChild(backdrop);
  document.body.appendChild(modal);

  // Close button functionality
  const closeButton = modal.querySelector('#closeGreeting');
  const closeModal = () => {
    backdrop.style.animation = 'fadeOut 0.3s ease-out';
    modal.style.animation = 'fadeOut 0.3s ease-out';
    setTimeout(() => {
      backdrop.remove();
      modal.remove();
    }, 300);
  };

  closeButton.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);
}
