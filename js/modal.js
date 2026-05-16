/**
 * Custom Modal System
 * Replaces native alert, confirm, and prompt
 */

(function() {
    const createModalStructure = () => {
        const overlay = document.createElement('div');
        overlay.id = 'custom-modal';
        overlay.className = 'modal-overlay';
        
        overlay.innerHTML = `
            <div class="modal-container">
                <h3 class="modal-title" id="modal-title">提示</h3>
                <p class="modal-message" id="modal-message"></p>
                <div class="modal-footer">
                    <button class="btn-primary modal-btn" id="modal-close-btn">确定</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(overlay);
        return overlay;
    };

    window.customAlert = (message, title = '提示') => {
        let overlay = document.getElementById('custom-modal');
        if (!overlay) {
            overlay = createModalStructure();
        }
        
        const titleEl = document.getElementById('modal-title');
        const messageEl = document.getElementById('modal-message');
        const closeBtn = document.getElementById('modal-close-btn');
        
        titleEl.textContent = title;
        messageEl.textContent = message;
        
        overlay.classList.add('active');
        
        return new Promise((resolve) => {
            const closeModal = () => {
                overlay.classList.remove('active');
                closeBtn.removeEventListener('click', closeModal);
                resolve();
            };
            
            closeBtn.addEventListener('click', closeModal);
            
            // Allow closing on overlay click
            overlay.onclick = (e) => {
                if (e.target === overlay) closeModal();
            };
        });
    };
    
    // Optional: Override native alert if desired, but using customAlert explicitly is safer for now.
    // window.alert = window.customAlert;
})();
