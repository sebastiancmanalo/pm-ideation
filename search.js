function searchIdeas(query, ideas) {
    if (!query || query.trim() === '') {
        return ideas;
    }
    
    const searchTerm = query.toLowerCase().trim();
    
    return ideas.filter(idea => {
        const title = (idea.title || '').toLowerCase();
        const prd = (idea.prd || '').toLowerCase();
        const vignettes = (idea.vignettes || '').toLowerCase();
        const solutions = (idea.solutions || '').toLowerCase();
        
        return title.includes(searchTerm) ||
               prd.includes(searchTerm) ||
               vignettes.includes(searchTerm) ||
               solutions.includes(searchTerm);
    });
}

function filterIdeas(statusFilter, ideas) {
    if (statusFilter === 'all') {
        return ideas;
    }
    
    return ideas.filter(idea => {
        const status = calculateStatus(idea);
        if (statusFilter === 'incomplete') {
            return status !== 'complete';
        }
        if (statusFilter === 'complete') {
            return status === 'complete';
        }
        return true;
    });
}

function sortIdeas(sortBy, ideas) {
    const sorted = [...ideas];
    
    switch (sortBy) {
        case 'oldest':
            sorted.sort((a, b) => a.createdAt - b.createdAt);
            break;
        case 'a-z':
            sorted.sort((a, b) => {
                const titleA = (a.title || '').toLowerCase();
                const titleB = (b.title || '').toLowerCase();
                return titleA.localeCompare(titleB);
            });
            break;
        case 'recent':
        default:
            sorted.sort((a, b) => b.updatedAt - a.updatedAt);
            break;
    }
    
    return sorted;
}

function calculateStatus(idea) {
    const prd = (idea.prd || '').trim();
    const vignettes = (idea.vignettes || '').trim();
    const solutions = (idea.solutions || '').trim();
    
    const hasPRD = prd.length > 0;
    const hasVignettes = vignettes.length > 0;
    const hasSolutions = solutions.length > 0;
    
    const filledCount = [hasPRD, hasVignettes, hasSolutions].filter(Boolean).length;
    
    if (filledCount === 0) {
        return 'empty';
    }
    if (filledCount === 3) {
        return 'complete';
    }
    return 'partial';
}

