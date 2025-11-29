
document.addEventListener('DOMContentLoaded', function() {
    let currentSlot = null;
    const modal = document.getElementById('playerModal');
    const playerInput = document.getElementById('playerInput');
    const saveBtn = document.getElementById('savePlayer');
    const cancelBtn = document.getElementById('cancelPlayer');
    const lineupNameInput = document.getElementById('lineupName');
// Set up player slot click handlers
    document.querySelectorAll('.player-slot').forEach(slot => {
        slot.addEventListener('click', function() {
            currentSlot = this;
            playerInput.value = this.querySelector('.player-name').textContent || '';
            modal.classList.remove('hidden');
            playerInput.focus();
        });
    });
    
    // Save player name
    saveBtn.addEventListener('click', function() {
        if (playerInput.value.trim()) {
            const nameElement = currentSlot.querySelector('.player-name');
            nameElement.textContent = playerInput.value.trim();
            // Adjust position based on name length to prevent overlap
            if (playerInput.value.trim().length > 8) {
                nameElement.style.fontSize = '0.75rem';
            } else {
                nameElement.style.fontSize = '0.875rem';
            }
currentSlot.querySelector('.player-circle').innerHTML = '';
            currentSlot.querySelector('.player-circle').style.background = 'linear-gradient(135deg, #3b82f6, #1d4ed8)';
            modal.classList.add('hidden');
        }
    });
    
    // Cancel player input
    cancelBtn.addEventListener('click', function() {
        modal.classList.add('hidden');
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });
    
    // Allow saving with Enter key
    playerInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            saveBtn.click();
        }
    });
    // Reset all players
    function resetLineup() {
        document.querySelectorAll('.player-slot').forEach(slot => {
            slot.querySelector('.player-name').textContent = '';
            slot.querySelector('.player-circle').innerHTML = '<i data-feather="plus"></i>';
            slot.querySelector('.player-circle').style.background = 'linear-gradient(145deg, #2196F3, #0D47A1)';
            feather.replace();
        });
        lineupNameInput.value = '';
    }

    // Initialize with default formation
    changeFormation('2-3-1');
});