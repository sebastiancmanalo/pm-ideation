function renderStatusIndicator(status) {
    const statusLabels = {
        'empty': 'Empty',
        'partial': 'Partial',
        'complete': 'Complete'
    };
    return `<span class="status-badge status-badge-${status}">${statusLabels[status]}</span>`;
}

function renderCard(idea) {
    const status = calculateStatus(idea);
    const statusIndicator = renderStatusIndicator(status);
    
    const createdAt = new Date(idea.createdAt);
    const updatedAt = new Date(idea.updatedAt);
    
    const createdStr = createdAt.toLocaleDateString();
    const updatedStr = updatedAt.toLocaleDateString();
    const timeStr = updatedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    const metaText = createdStr === updatedStr 
        ? `Created: ${createdStr} ${timeStr}`
        : `Updated: ${updatedStr} ${timeStr}`;
    
    return `
        <div class="idea-card" data-id="${idea.id}">
            <div class="idea-card-header">
                <div class="idea-card-title">${escapeHtml(idea.title || 'Untitled')}</div>
                ${statusIndicator}
            </div>
            <div class="idea-card-meta">${metaText}</div>
        </div>
    `;
}

function renderModal(idea) {
    const title = escapeHtml(idea.title || '');
    const prd = escapeHtml(idea.prd || '');
    const vignettes = escapeHtml(idea.vignettes || '');
    const solutions = escapeHtml(idea.solutions || '');
    
    return `
        <div class="modal-header">
            <div class="modal-title-container">
                <input 
                    type="text" 
                    id="modal-title-input" 
                    value="${title}" 
                    placeholder="Idea title"
                />
            </div>
            <button class="modal-close" id="modal-close">×</button>
        </div>
        <div class="modal-body">
            <div class="modal-section">
                <label class="modal-section-label" for="modal-prd">PRD</label>
                <textarea 
                    id="modal-prd" 
                    class="modal-section-textarea" 
                    placeholder="Problem, goals, success metrics..."
                >${prd}</textarea>
            </div>
            <div class="modal-section">
                <label class="modal-section-label" for="modal-vignettes">Vignettes</label>
                <textarea 
                    id="modal-vignettes" 
                    class="modal-section-textarea" 
                    placeholder="User complaints, quotes, observations..."
                >${vignettes}</textarea>
            </div>
            <div class="modal-section">
                <label class="modal-section-label" for="modal-solutions">Solutions</label>
                <textarea 
                    id="modal-solutions" 
                    class="modal-section-textarea" 
                    placeholder="Potential solutions, ideas..."
                >${solutions}</textarea>
            </div>
        </div>
        <div class="modal-footer">
            <div class="auto-save-indicator" id="auto-save-indicator">Auto-saving...</div>
            <button class="btn btn-danger" id="modal-delete">Delete</button>
        </div>
    `;
}

function renderEmptyState() {
    return `
        <div class="empty-state">
            <h2>No ideas yet</h2>
            <p>Click "+ New Idea" button or press 'N' to create your first idea</p>
        </div>
    `;
}

function renderHeaderHTML() {
    return `
        <div class="header-content">
            <div class="search-container">
                <input 
                    type="text" 
                    id="search-input" 
                    placeholder="Search ideas..."
                />
            </div>
            <div class="filter-sort-container">
                <select id="filter-select">
                    <option value="all">All</option>
                    <option value="incomplete">Incomplete</option>
                    <option value="complete">Complete</option>
                </select>
                <select id="sort-select">
                    <option value="recent">Recently edited</option>
                    <option value="oldest">Oldest first</option>
                    <option value="a-z">A-Z</option>
                </select>
            </div>
            <div class="actions-container">
                <button class="btn" id="new-idea-btn">+ New Idea</button>
                <button class="btn" id="export-btn">Export</button>
                <button class="btn" id="import-btn">Import</button>
                <input type="file" id="import-file-input" class="file-input" accept=".json">
            </div>
        </div>
    `;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

