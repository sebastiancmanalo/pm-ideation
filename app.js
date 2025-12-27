let ideas = [];
let currentFilter = 'all';
let currentSort = 'recent';
let currentSearch = '';
let openModalId = null;
let autoSaveTimeout = null;
let isSaving = false;

function init() {
    ideas = loadIdeas();
    renderHeader();
    renderIdeas();
    setupEventListeners();
}

function renderHeader() {
    const header = document.getElementById('header');
    header.innerHTML = renderHeaderHTML();
    
    const searchInput = document.getElementById('search-input');
    const filterSelect = document.getElementById('filter-select');
    const sortSelect = document.getElementById('sort-select');
    const newIdeaBtn = document.getElementById('new-idea-btn');
    const exportBtn = document.getElementById('export-btn');
    const importBtn = document.getElementById('import-btn');
    const importFileInput = document.getElementById('import-file-input');
    
    searchInput.value = currentSearch;
    filterSelect.value = currentFilter;
    sortSelect.value = currentSort;
    
    searchInput.addEventListener('input', function(event) {
        currentSearch = event.target.value;
        debouncedRenderIdeas();
    });
    
    filterSelect.addEventListener('change', function(event) {
        currentFilter = event.target.value;
        renderIdeas();
    });
    
    sortSelect.addEventListener('change', function(event) {
        currentSort = event.target.value;
        renderIdeas();
    });
    
    newIdeaBtn.addEventListener('click', createIdea);
    
    exportBtn.addEventListener('click', handleExport);
    
    importBtn.addEventListener('click', function() {
        importFileInput.click();
    });
    
    importFileInput.addEventListener('change', function(event) {
        const file = event.target.files[0];
        if (file) {
            handleImport(file);
            event.target.value = '';
        }
    });
}

function renderIdeas() {
    let filtered = ideas;
    
    filtered = searchIdeas(currentSearch, filtered);
    filtered = filterIdeas(currentFilter, filtered);
    filtered = sortIdeas(currentSort, filtered);
    
    const grid = document.getElementById('ideas-grid');
    const emptyState = document.getElementById('empty-state');
    
    if (filtered.length === 0 && ideas.length === 0) {
        grid.classList.add('hidden');
        emptyState.classList.remove('hidden');
        emptyState.innerHTML = renderEmptyState();
    } else if (filtered.length === 0) {
        grid.classList.add('hidden');
        emptyState.classList.remove('hidden');
        emptyState.innerHTML = '<div class="empty-state"><h2>No ideas match your search</h2></div>';
    } else {
        grid.classList.remove('hidden');
        emptyState.classList.add('hidden');
        grid.innerHTML = filtered.map(idea => renderCard(idea)).join('');
        
        const cards = grid.querySelectorAll('.idea-card');
        cards.forEach(card => {
            card.addEventListener('click', function() {
                const id = card.getAttribute('data-id');
                openModal(id);
            });
        });
    }
}

function debouncedRenderIdeas() {
    clearTimeout(autoSaveTimeout);
    autoSaveTimeout = setTimeout(() => {
        renderIdeas();
    }, 150);
}

function createIdea() {
    const now = Date.now();
    const newIdea = {
        id: `idea-${now}`,
        title: '',
        prd: '',
        vignettes: '',
        solutions: '',
        createdAt: now,
        updatedAt: now,
        status: 'empty'
    };
    
    ideas.push(newIdea);
    saveIdeas(ideas);
    renderIdeas();
    openModal(newIdea.id);
    
    setTimeout(() => {
        const titleInput = document.getElementById('modal-title-input');
        if (titleInput) {
            titleInput.focus();
        }
    }, 100);
}

function updateIdea(id, field, value) {
    const idea = ideas.find(i => i.id === id);
    if (!idea) {
        return;
    }
    
    idea[field] = value;
    idea.updatedAt = Date.now();
    idea.status = calculateStatus(idea);
    
    scheduleAutoSave();
    updateModalStatus();
}

function scheduleAutoSave() {
    clearTimeout(autoSaveTimeout);
    const indicator = document.getElementById('auto-save-indicator');
    if (indicator) {
        indicator.textContent = 'Saving...';
    }
    
    autoSaveTimeout = setTimeout(() => {
        if (saveIdeas(ideas)) {
            if (indicator) {
                indicator.textContent = 'Saved';
                setTimeout(() => {
                    if (indicator) {
                        indicator.textContent = 'Auto-saving...';
                    }
                }, 1000);
            }
            renderIdeas();
        } else {
            if (indicator) {
                indicator.textContent = 'Save failed';
            }
        }
    }, 300);
}

function updateModalStatus() {
    if (!openModalId) {
        return;
    }
    
    const idea = ideas.find(i => i.id === openModalId);
    if (!idea) {
        return;
    }
    
    const status = calculateStatus(idea);
    idea.status = status;
}

function deleteIdea(id) {
    if (!confirm('Are you sure you want to delete this idea? This action cannot be undone.')) {
        return;
    }
    
    ideas = ideas.filter(i => i.id !== id);
    saveIdeas(ideas);
    closeModal();
    renderIdeas();
}

function openModal(id) {
    openModalId = id;
    const idea = ideas.find(i => i.id === id);
    
    if (!idea) {
        return;
    }
    
    const overlay = document.getElementById('modal-overlay');
    const modal = document.getElementById('modal');
    
    overlay.classList.remove('hidden');
    modal.innerHTML = renderModal(idea);
    
    setupModalEventListeners();
}

function closeModal() {
    openModalId = null;
    const overlay = document.getElementById('modal-overlay');
    overlay.classList.add('hidden');
    clearTimeout(autoSaveTimeout);
}

function setupModalEventListeners() {
    const closeBtn = document.getElementById('modal-close');
    const deleteBtn = document.getElementById('modal-delete');
    const titleInput = document.getElementById('modal-title-input');
    const prdInput = document.getElementById('modal-prd');
    const vignettesInput = document.getElementById('modal-vignettes');
    const solutionsInput = document.getElementById('modal-solutions');
    const overlay = document.getElementById('modal-overlay');
    
    closeBtn.addEventListener('click', closeModal);
    
    overlay.addEventListener('click', function(event) {
        if (event.target === overlay) {
            closeModal();
        }
    });
    
    deleteBtn.addEventListener('click', function() {
        if (openModalId) {
            deleteIdea(openModalId);
        }
    });
    
    titleInput.addEventListener('input', function(event) {
        if (openModalId) {
            updateIdea(openModalId, 'title', event.target.value);
        }
    });
    
    prdInput.addEventListener('input', function(event) {
        if (openModalId) {
            updateIdea(openModalId, 'prd', event.target.value);
        }
    });
    
    vignettesInput.addEventListener('input', function(event) {
        if (openModalId) {
            updateIdea(openModalId, 'vignettes', event.target.value);
        }
    });
    
    solutionsInput.addEventListener('input', function(event) {
        if (openModalId) {
            updateIdea(openModalId, 'solutions', event.target.value);
        }
    });
}

function setupEventListeners() {
    window.createNewIdea = createIdea;
    window.closeModal = closeModal;
    window.manualSave = function() {
        if (saveIdeas(ideas)) {
            const indicator = document.getElementById('auto-save-indicator');
            if (indicator) {
                indicator.textContent = 'Saved manually';
                setTimeout(() => {
                    if (indicator) {
                        indicator.textContent = 'Auto-saving...';
                    }
                }, 1500);
            }
        }
    };
}

function handleExport() {
    exportToJSON(ideas);
}

function handleImport(file) {
    importFromJSON(file, function(importedData) {
        if (importedData.length === 0) {
            alert('The imported file contains no ideas.');
            return;
        }
        
        const shouldReplace = confirm(
            `Import ${importedData.length} idea(s).\n\n` +
            'Click OK to REPLACE all current ideas.\n' +
            'Click Cancel to MERGE (new ideas will be added, existing ones updated by ID).'
        );
        
        if (shouldReplace) {
            ideas = importedData;
        } else {
            const existingIds = new Set(ideas.map(i => i.id));
            
            importedData.forEach(importedIdea => {
                const existingIndex = ideas.findIndex(i => i.id === importedIdea.id);
                if (existingIndex >= 0) {
                    ideas[existingIndex] = importedIdea;
                } else {
                    if (!importedIdea.id || existingIds.has(importedIdea.id)) {
                        importedIdea.id = `idea-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
                    }
                    ideas.push(importedIdea);
                    existingIds.add(importedIdea.id);
                }
            });
        }
        
        ideas.forEach(idea => {
            if (!idea.createdAt) {
                idea.createdAt = Date.now();
            }
            if (!idea.updatedAt) {
                idea.updatedAt = Date.now();
            }
            idea.status = calculateStatus(idea);
        });
        
        saveIdeas(ideas);
        renderIdeas();
    });
}

document.addEventListener('DOMContentLoaded', init);

