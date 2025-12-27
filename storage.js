const STORAGE_KEY = 'pm-ideation-board';

function loadIdeas() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        if (!data) {
            return [];
        }
        return JSON.parse(data);
    } catch (error) {
        console.error('Error loading ideas from localStorage:', error);
        return [];
    }
}

function saveIdeas(ideas) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(ideas));
        return true;
    } catch (error) {
        if (error.name === 'QuotaExceededError') {
            console.error('localStorage quota exceeded');
            alert('Storage limit reached. Please export some ideas to free up space.');
            return false;
        }
        console.error('Error saving ideas to localStorage:', error);
        return false;
    }
}

function exportToJSON(ideas) {
    try {
        const dataStr = JSON.stringify(ideas, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        
        const date = new Date();
        const dateStr = date.toISOString().split('T')[0];
        link.download = `pm-ideation-board-${dateStr}.json`;
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        return true;
    } catch (error) {
        console.error('Error exporting to JSON:', error);
        alert('Failed to export ideas. Please try again.');
        return false;
    }
}

function importFromJSON(file, onComplete) {
    const reader = new FileReader();
    
    reader.onload = function(event) {
        try {
            const importedData = JSON.parse(event.target.result);
            
            if (!Array.isArray(importedData)) {
                throw new Error('Invalid JSON format: expected an array');
            }
            
            onComplete(importedData);
        } catch (error) {
            console.error('Error parsing JSON file:', error);
            alert('Invalid JSON file. Please check the file format.');
        }
    };
    
    reader.onerror = function() {
        console.error('Error reading file');
        alert('Failed to read file. Please try again.');
    };
    
    reader.readAsText(file);
}

