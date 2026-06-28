document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Alert auto-dismiss
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(alert => {
        setTimeout(() => {
            const bsAlert = new bootstrap.Alert(alert);
            bsAlert.close();
        }, 4000);
    });

    // 2. Filter form auto-submit on parent dashboard
    const filterForm = document.getElementById('filterForm');
    if (filterForm) {
        const selects = filterForm.querySelectorAll('select');
        selects.forEach(select => {
            select.addEventListener('change', () => {
                filterForm.submit();
            });
        });
        
        const clearBtn = document.getElementById('clearFilters');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                window.location.href = '/parent/dashboard';
            });
        }
    }

    // 3. Delete confirmation
    const deleteForms = document.querySelectorAll('.delete-form');
    deleteForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            if (!confirm('Are you sure you want to delete this story? This cannot be undone.')) {
                e.preventDefault();
            }
        });
    });

    // 4. Loading spinner on Generate Story
    const generateForm = document.getElementById('generateForm');
    if (generateForm) {
        generateForm.addEventListener('submit', () => {
            const btn = document.getElementById('generateBtn');
            const spinner = document.getElementById('loadingSpinner');
            btn.classList.add('d-none');
            spinner.classList.remove('d-none');
        });
    }

    // 5. Character counter for story title
    const titleInput = document.getElementById('titleInput');
    const charCount = document.getElementById('charCount');
    if (titleInput && charCount) {
        titleInput.addEventListener('input', () => {
            const length = titleInput.value.length;
            charCount.textContent = `${length} / 60 characters`;
            if (length > 60) {
                charCount.classList.add('text-danger');
            } else {
                charCount.classList.remove('text-danger');
            }
        });
    }

    // 6. Panel numbering for story reading
    const comicPanels = document.querySelectorAll('.comic-panel');
    if (comicPanels.length > 0) {
        comicPanels.forEach((panel, index) => {
            let badge = document.createElement('div');
            badge.className = 'panel-badge font-heading';
            badge.textContent = `Panel ${index + 1}`;
            panel.appendChild(badge);
        });
    }
});
