function setupKeyboardShortcuts() {
    document.addEventListener('keydown', function(event) {
        const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
        const modKey = isMac ? event.metaKey : event.ctrlKey;
        
        // Check if user is typing in an input/textarea
        const isInputFocused = document.activeElement && 
            (document.activeElement.tagName === 'INPUT' || 
             document.activeElement.tagName === 'TEXTAREA');
        
        // Use 'n' key when not in input field - more unique and less likely to conflict
        if (!isInputFocused && (event.key === 'n' || event.key === 'N')) {
            event.preventDefault();
            if (typeof window.createNewIdea === 'function') {
                window.createNewIdea();
            }
            return false;
        }
        
        if (modKey && event.key === 'k') {
            event.preventDefault();
            const searchInput = document.getElementById('search-input');
            if (searchInput) {
                searchInput.focus();
                searchInput.select();
            }
        }
        
        if (modKey && event.key === 's') {
            event.preventDefault();
            if (typeof window.manualSave === 'function') {
                window.manualSave();
            }
        }
        
        if (event.key === 'Escape') {
            if (typeof window.closeModal === 'function') {
                window.closeModal();
            }
        }
    });
}

document.addEventListener('DOMContentLoaded', setupKeyboardShortcuts);

