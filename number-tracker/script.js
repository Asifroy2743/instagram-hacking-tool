class NumberTracker {
    constructor() {
        this.numbers = this.loadFromStorage();
        this.init();
    }

    init() {
        this.form = document.getElementById('numberForm');
        this.numberInput = document.getElementById('numberInput');
        this.labelInput = document.getElementById('labelInput');
        this.noteInput = document.getElementById('noteInput');
        this.numbersList = document.getElementById('numbersList');
        this.searchInput = document.getElementById('searchInput');
        this.clearAllBtn = document.getElementById('clearAll');

        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        this.searchInput.addEventListener('input', () => this.filterNumbers());
        this.clearAllBtn.addEventListener('click', () => this.clearAll());

        this.render();
        this.updateStats();
    }

    handleSubmit(e) {
        e.preventDefault();

        const number = parseFloat(this.numberInput.value);
        const label = this.labelInput.value.trim();
        const note = this.noteInput.value.trim();

        const entry = {
            id: Date.now(),
            number: number,
            label: label || 'Untitled',
            note: note,
            date: new Date().toLocaleString()
        };

        this.numbers.unshift(entry);
        this.saveToStorage();
        this.render();
        this.updateStats();
        this.form.reset();
        this.numberInput.focus();
    }

    deleteNumber(id) {
        if (confirm('Are you sure you want to delete this entry?')) {
            this.numbers = this.numbers.filter(num => num.id !== id);
            this.saveToStorage();
            this.render();
            this.updateStats();
        }
    }

    clearAll() {
        if (this.numbers.length === 0) {
            alert('No numbers to clear!');
            return;
        }

        if (confirm('Are you sure you want to delete all entries? This cannot be undone.')) {
            this.numbers = [];
            this.saveToStorage();
            this.render();
            this.updateStats();
        }
    }

    filterNumbers() {
        const searchTerm = this.searchInput.value.toLowerCase();
        const filtered = this.numbers.filter(num => {
            return num.label.toLowerCase().includes(searchTerm) ||
                   num.note.toLowerCase().includes(searchTerm) ||
                   num.number.toString().includes(searchTerm);
        });
        this.render(filtered);
    }

    render(numbersToRender = this.numbers) {
        if (numbersToRender.length === 0) {
            this.numbersList.innerHTML = `
                <div class="empty-state">
                    <p>${this.searchInput.value ? 'No matching numbers found.' : 'No numbers tracked yet. Add your first number above!'}</p>
                </div>
            `;
            return;
        }

        this.numbersList.innerHTML = numbersToRender.map(num => `
            <div class="number-item">
                <div class="number-content">
                    <div class="number-value">${this.formatNumber(num.number)}</div>
                    <div class="number-label">${this.escapeHtml(num.label)}</div>
                    ${num.note ? `<div class="number-note">${this.escapeHtml(num.note)}</div>` : ''}
                    <div class="number-date">Added: ${num.date}</div>
                </div>
                <button class="btn btn-delete" onclick="tracker.deleteNumber(${num.id})">Delete</button>
            </div>
        `).join('');
    }

    updateStats() {
        const totalCount = this.numbers.length;
        const numbers = this.numbers.map(n => n.number);
        
        const totalSum = numbers.reduce((sum, num) => sum + num, 0);
        const average = totalCount > 0 ? totalSum / totalCount : 0;
        const min = totalCount > 0 ? Math.min(...numbers) : 0;
        const max = totalCount > 0 ? Math.max(...numbers) : 0;
        const range = max - min;

        document.getElementById('totalCount').textContent = totalCount;
        document.getElementById('totalSum').textContent = this.formatNumber(totalSum);
        document.getElementById('average').textContent = this.formatNumber(average);
        document.getElementById('range').textContent = this.formatNumber(range);
    }

    formatNumber(num) {
        if (Number.isInteger(num)) {
            return num.toLocaleString();
        }
        return num.toLocaleString(undefined, { 
            minimumFractionDigits: 0, 
            maximumFractionDigits: 2 
        });
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    saveToStorage() {
        localStorage.setItem('numberTracker', JSON.stringify(this.numbers));
    }

    loadFromStorage() {
        const data = localStorage.getItem('numberTracker');
        return data ? JSON.parse(data) : [];
    }
}

let tracker;
document.addEventListener('DOMContentLoaded', () => {
    tracker = new NumberTracker();
});
