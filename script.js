// State management
const state = {
    gender: 'boys',
    view: 'front',
    style: 'polo',
    designType: 'solid',
    primaryColor: '#1E3A8A',
    accentColor: '#FFFFFF',
    logo: {
        type: 'none', // 'none', 'star', 'shield', 'eagle', 'custom'
        customImage: null,
        size: 50
    }
};

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    renderUniform();
    updateSummary();
});

// Event Listeners
function initializeEventListeners() {
    // View controls
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', handleViewChange);
    });

    // Style selection
    document.getElementById('styleSelect').addEventListener('change', handleStyleChange);

    // Design type
    document.querySelectorAll('input[name="designType"]').forEach(radio => {
        radio.addEventListener('change', handleDesignTypeChange);
    });

    // Primary color presets
    document.querySelectorAll('.color-presets .color-box').forEach(box => {
        box.addEventListener('click', (e) => handleColorPresetClick(e, 'primary'));
    });

    // Accent color presets
    document.querySelectorAll('.accent-presets .color-box').forEach(box => {
        box.addEventListener('click', (e) => handleColorPresetClick(e, 'accent'));
    });

    // Color pickers
    document.getElementById('primaryColorPicker').addEventListener('input', handlePrimaryColorPicker);
    document.getElementById('accentColorPicker').addEventListener('input', handleAccentColorPicker);

    // Hex inputs
    document.getElementById('primaryHexInput').addEventListener('change', handlePrimaryHexInput);
    document.getElementById('accentHexInput').addEventListener('change', handleAccentHexInput);

    // Logo presets
    document.querySelectorAll('.logo-option').forEach(option => {
        option.addEventListener('click', handleLogoPresetClick);
    });

    // Logo upload
    document.getElementById('logoUpload').addEventListener('change', handleLogoUpload);

    // Logo size
    document.getElementById('logoSize').addEventListener('input', handleLogoSizeChange);

    // Export button
    document.getElementById('exportBtn').addEventListener('click', handleExport);
}

// View change handlers
function handleViewChange(e) {
    const btn = e.currentTarget;
    const gender = btn.dataset.gender;
    const view = btn.dataset.view;

    if (gender) {
        document.querySelectorAll('[data-gender]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.gender = gender;
        
        // Check if current style is dress and gender is boys
        if (state.style === 'dress' && gender === 'boys') {
            state.style = 'polo';
            document.getElementById('styleSelect').value = 'polo';
        }
    }

    if (view) {
        document.querySelectorAll('[data-view]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.view = view;
    }

    renderUniform();
    updateSummary();
}

function handleStyleChange(e) {
    const newStyle = e.target.value;
    
    // Prevent dress selection for boys
    if (newStyle === 'dress' && state.gender === 'boys') {
        alert('Dress style is only available for girls.');
        e.target.value = state.style;
        return;
    }
    
    state.style = newStyle;
    renderUniform();
    updateSummary();
}

function handleDesignTypeChange(e) {
    state.designType = e.target.value;
    const accentSection = document.getElementById('accentColorSection');
    const summaryAccentItem = document.getElementById('summaryAccentItem');
    
    if (state.designType === 'twotone') {
        accentSection.style.display = 'block';
        summaryAccentItem.style.display = 'block';
    } else {
        accentSection.style.display = 'none';
        summaryAccentItem.style.display = 'none';
    }
    
    renderUniform();
    updateSummary();
}

// Color handlers
function handleColorPresetClick(e, type) {
    const color = e.currentTarget.dataset.color;
    
    if (type === 'primary') {
        state.primaryColor = color;
        document.getElementById('primaryColorPicker').value = color;
        document.getElementById('primaryHexInput').value = color;
        
        // Update selected state
        document.querySelectorAll('.color-presets .color-box').forEach(box => {
            box.classList.remove('selected');
        });
        e.currentTarget.classList.add('selected');
    } else {
        state.accentColor = color;
        document.getElementById('accentColorPicker').value = color;
        document.getElementById('accentHexInput').value = color;
        
        // Update selected state
        document.querySelectorAll('.accent-presets .color-box').forEach(box => {
            box.classList.remove('selected');
        });
        e.currentTarget.classList.add('selected');
    }
    
    renderUniform();
    updateSummary();
}

function handlePrimaryColorPicker(e) {
    state.primaryColor = e.target.value;
    document.getElementById('primaryHexInput').value = e.target.value;
    renderUniform();
    updateSummary();
}

function handleAccentColorPicker(e) {
    state.accentColor = e.target.value;
    document.getElementById('accentHexInput').value = e.target.value;
    renderUniform();
    updateSummary();
}

function handlePrimaryHexInput(e) {
    let hex = e.target.value;
    if (!hex.startsWith('#')) {
        hex = '#' + hex;
    }
    if (/^#[0-9A-F]{6}$/i.test(hex)) {
        state.primaryColor = hex;
        document.getElementById('primaryColorPicker').value = hex;
        renderUniform();
        updateSummary();
    } else {
        e.target.value = state.primaryColor;
    }
}

function handleAccentHexInput(e) {
    let hex = e.target.value;
    if (!hex.startsWith('#')) {
        hex = '#' + hex;
    }
    if (/^#[0-9A-F]{6}$/i.test(hex)) {
        state.accentColor = hex;
        document.getElementById('accentColorPicker').value = hex;
        renderUniform();
        updateSummary();
    } else {
        e.target.value = state.accentColor;
    }
}

// Logo handlers
function handleLogoPresetClick(e) {
    const logoType = e.currentTarget.dataset.logo;
    state.logo.type = logoType;
    state.logo.customImage = null;
    
    // Update selected state
    document.querySelectorAll('.logo-option').forEach(option => {
        option.classList.remove('selected');
    });
    e.currentTarget.classList.add('selected');
    
    renderUniform();
    updateSummary();
}

function handleLogoUpload(e) {
    const file = e.target.files[0];
    if (file && file.type === 'image/png') {
        const reader = new FileReader();
        reader.onload = (event) => {
            state.logo.type = 'custom';
            state.logo.customImage = event.target.result;
            
            // Deselect preset logos
            document.querySelectorAll('.logo-option').forEach(option => {
                option.classList.remove('selected');
            });
            
            renderUniform();
            updateSummary();
        };
        reader.readAsDataURL(file);
    } else {
        alert('Please upload a PNG file.');
    }
}

function handleLogoSizeChange(e) {
    state.logo.size = parseInt(e.target.value);
    document.getElementById('logoSizeValue').textContent = e.target.value;
    renderUniform();
}

// Render uniform
function renderUniform() {
    const display = document.getElementById('uniformDisplay');
    const { gender, view, style, designType, primaryColor, accentColor } = state;
    
    let svg = '';
    
    if (gender === 'boys') {
        if (view === 'front') {
            svg = renderBoysFront(style, designType, primaryColor, accentColor);
        } else {
            svg = renderBoysBack(style, designType, primaryColor, accentColor);
        }
    } else {
        if (view === 'front') {
            svg = renderGirlsFront(style, designType, primaryColor, accentColor);
        } else {
            svg = renderGirlsBack(style, designType, primaryColor, accentColor);
        }
    }
    
    display.innerHTML = svg;
    
    // Add logo if needed
    if (state.logo.type !== 'none') {
        addLogoToUniform();
    }
}

// Boys Front View
function renderBoysFront(style, designType, primaryColor, accentColor) {
    const isTwoTone = designType === 'twotone';
    
    if (style === 'polo') {
        return `
            <svg width="400" height="600" viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg">
                <!-- Body -->
                <path d="M 140 120 L 120 180 L 120 400 L 140 500 L 260 500 L 280 400 L 280 180 L 260 120 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Collar -->
                <path d="M 180 120 L 160 150 L 200 180 L 240 150 L 220 120 Z" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Button placket -->
                <path d="M 195 180 L 195 300 L 205 300 L 205 180 Z" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="1.5"/>
                
                <!-- Buttons -->
                <circle cx="200" cy="200" r="3" fill="#444"/>
                <circle cx="200" cy="230" r="3" fill="#444"/>
                <circle cx="200" cy="260" r="3" fill="#444"/>
                
                <!-- Sleeves -->
                <path d="M 140 120 L 90 140 L 80 220 L 100 240 L 120 180 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                <path d="M 260 120 L 310 140 L 320 220 L 300 240 L 280 180 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Sleeve cuffs -->
                ${isTwoTone ? `
                    <path d="M 80 220 L 80 240 L 100 240 L 100 220 Z" fill="${accentColor}" stroke="#333" stroke-width="1"/>
                    <path d="M 320 220 L 320 240 L 300 240 L 300 220 Z" fill="${accentColor}" stroke="#333" stroke-width="1"/>
                ` : ''}
                
                <!-- Collar detail lines -->
                <line x1="180" y1="120" x2="160" y2="150" stroke="#333" stroke-width="1.5"/>
                <line x1="220" y1="120" x2="240" y2="150" stroke="#333" stroke-width="1.5"/>
                
                <!-- Logo placeholder -->
                <g id="logoContainer" transform="translate(150, 350)"></g>
            </svg>
        `;
    } else if (style === 'button-shirt') {
        return `
            <svg width="400" height="600" viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg">
                <!-- Body -->
                <path d="M 130 120 L 115 180 L 115 420 L 135 520 L 265 520 L 285 420 L 285 180 L 270 120 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Collar -->
                <path d="M 170 120 L 150 140 L 165 160 L 200 145 Z" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="2"/>
                <path d="M 230 120 L 250 140 L 235 160 L 200 145 Z" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Button placket -->
                <rect x="190" y="160" width="20" height="250" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="1.5"/>
                
                <!-- Buttons -->
                <circle cx="200" cy="180" r="4" fill="#444"/>
                <circle cx="200" cy="220" r="4" fill="#444"/>
                <circle cx="200" cy="260" r="4" fill="#444"/>
                <circle cx="200" cy="300" r="4" fill="#444"/>
                <circle cx="200" cy="340" r="4" fill="#444"/>
                <circle cx="200" cy="380" r="4" fill="#444"/>
                
                <!-- Pocket -->
                <rect x="145" y="240" width="35" height="40" 
                      fill="none" stroke="#333" stroke-width="1.5" rx="3"/>
                
                <!-- Sleeves -->
                <path d="M 130 120 L 70 150 L 60 280 L 85 300 L 115 180 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                <path d="M 270 120 L 330 150 L 340 280 L 315 300 L 285 180 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Cuffs -->
                ${isTwoTone ? `
                    <path d="M 60 280 L 60 300 L 85 300 L 85 280 Z" fill="${accentColor}" stroke="#333" stroke-width="1"/>
                    <path d="M 340 280 L 340 300 L 315 300 L 315 280 Z" fill="${accentColor}" stroke="#333" stroke-width="1"/>
                ` : ''}
                
                <!-- Logo placeholder -->
                <g id="logoContainer" transform="translate(145, 380)"></g>
            </svg>
        `;
    } else if (style === 'sweater') {
        return `
            <svg width="400" height="600" viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg">
                <!-- Body -->
                <path d="M 125 140 L 110 190 L 110 440 L 130 530 L 270 530 L 290 440 L 290 190 L 275 140 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Neck ribbing -->
                <ellipse cx="200" cy="140" rx="40" ry="20" 
                         fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="2"/>
                <ellipse cx="200" cy="145" rx="35" ry="15" fill="${primaryColor}"/>
                
                <!-- Bottom ribbing -->
                <rect x="130" y="515" width="140" height="15" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="1"/>
                <line x1="130" y1="520" x2="270" y2="520" stroke="#333" stroke-width="0.5"/>
                <line x1="130" y1="525" x2="270" y2="525" stroke="#333" stroke-width="0.5"/>
                
                <!-- Sleeves -->
                <path d="M 125 140 L 60 170 L 50 320 L 75 340 L 110 190 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                <path d="M 275 140 L 340 170 L 350 320 L 325 340 L 290 190 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Sleeve cuffs -->
                <rect x="50" y="320" width="25" height="20" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="1"/>
                <rect x="325" y="320" width="25" height="20" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="1"/>
                
                <!-- Ribbing lines -->
                <line x1="50" y1="325" x2="75" y2="325" stroke="#333" stroke-width="0.5"/>
                <line x1="50" y1="330" x2="75" y2="330" stroke="#333" stroke-width="0.5"/>
                <line x1="50" y1="335" x2="75" y2="335" stroke="#333" stroke-width="0.5"/>
                <line x1="325" y1="325" x2="350" y2="325" stroke="#333" stroke-width="0.5"/>
                <line x1="325" y1="330" x2="350" y2="330" stroke="#333" stroke-width="0.5"/>
                <line x1="325" y1="335" x2="350" y2="335" stroke="#333" stroke-width="0.5"/>
                
                <!-- Logo placeholder -->
                <g id="logoContainer" transform="translate(145, 400)"></g>
            </svg>
        `;
    }
    
    return '';
}

// Boys Back View
function renderBoysBack(style, designType, primaryColor, accentColor) {
    const isTwoTone = designType === 'twotone';
    
    if (style === 'polo') {
        return `
            <svg width="400" height="600" viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg">
                <!-- Body -->
                <path d="M 140 120 L 120 180 L 120 400 L 140 500 L 260 500 L 280 400 L 280 180 L 260 120 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Collar back -->
                <rect x="180" y="120" width="40" height="15" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Center seam -->
                <line x1="200" y1="135" x2="200" y2="500" stroke="#333" stroke-width="1" stroke-dasharray="5,5"/>
                
                <!-- Sleeves -->
                <path d="M 140 120 L 90 140 L 80 220 L 100 240 L 120 180 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                <path d="M 260 120 L 310 140 L 320 220 L 300 240 L 280 180 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Sleeve cuffs -->
                ${isTwoTone ? `
                    <path d="M 80 220 L 80 240 L 100 240 L 100 220 Z" fill="${accentColor}" stroke="#333" stroke-width="1"/>
                    <path d="M 320 220 L 320 240 L 300 240 L 300 220 Z" fill="${accentColor}" stroke="#333" stroke-width="1"/>
                ` : ''}
                
                <!-- Logo placeholder (back) -->
                <g id="logoContainer" transform="translate(150, 200)"></g>
            </svg>
        `;
    } else if (style === 'button-shirt') {
        return `
            <svg width="400" height="600" viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg">
                <!-- Body -->
                <path d="M 130 120 L 115 180 L 115 420 L 135 520 L 265 520 L 285 420 L 285 180 L 270 120 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Collar back -->
                <rect x="175" y="120" width="50" height="18" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Yoke seam -->
                <path d="M 130 160 Q 200 165 270 160" stroke="#333" stroke-width="1.5" fill="none"/>
                
                <!-- Center pleat -->
                <line x1="200" y1="165" x2="200" y2="520" stroke="#333" stroke-width="1.5"/>
                <line x1="190" y1="165" x2="190" y2="400" stroke="#333" stroke-width="1" stroke-dasharray="3,3"/>
                <line x1="210" y1="165" x2="210" y2="400" stroke="#333" stroke-width="1" stroke-dasharray="3,3"/>
                
                <!-- Sleeves -->
                <path d="M 130 120 L 70 150 L 60 280 L 85 300 L 115 180 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                <path d="M 270 120 L 330 150 L 340 280 L 315 300 L 285 180 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Cuffs -->
                ${isTwoTone ? `
                    <path d="M 60 280 L 60 300 L 85 300 L 85 280 Z" fill="${accentColor}" stroke="#333" stroke-width="1"/>
                    <path d="M 340 280 L 340 300 L 315 300 L 315 280 Z" fill="${accentColor}" stroke="#333" stroke-width="1"/>
                ` : ''}
                
                <!-- Logo placeholder (back) -->
                <g id="logoContainer" transform="translate(145, 250)"></g>
            </svg>
        `;
    } else if (style === 'sweater') {
        return `
            <svg width="400" height="600" viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg">
                <!-- Body -->
                <path d="M 125 140 L 110 190 L 110 440 L 130 530 L 270 530 L 290 440 L 290 190 L 275 140 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Neck ribbing back -->
                <ellipse cx="200" cy="140" rx="40" ry="18" 
                         fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Bottom ribbing -->
                <rect x="130" y="515" width="140" height="15" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="1"/>
                <line x1="130" y1="520" x2="270" y2="520" stroke="#333" stroke-width="0.5"/>
                <line x1="130" y1="525" x2="270" y2="525" stroke="#333" stroke-width="0.5"/>
                
                <!-- Center seam -->
                <line x1="200" y1="155" x2="200" y2="515" stroke="#333" stroke-width="1" stroke-dasharray="5,5"/>
                
                <!-- Sleeves -->
                <path d="M 125 140 L 60 170 L 50 320 L 75 340 L 110 190 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                <path d="M 275 140 L 340 170 L 350 320 L 325 340 L 290 190 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Sleeve cuffs -->
                <rect x="50" y="320" width="25" height="20" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="1"/>
                <rect x="325" y="320" width="25" height="20" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="1"/>
                
                <!-- Logo placeholder (back) -->
                <g id="logoContainer" transform="translate(145, 250)"></g>
            </svg>
        `;
    }
    
    return '';
}

// Girls Front View
function renderGirlsFront(style, designType, primaryColor, accentColor) {
    const isTwoTone = designType === 'twotone';
    
    if (style === 'dress') {
        return `
            <svg width="400" height="600" viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg">
                <!-- Body -->
                <path d="M 140 120 L 120 180 L 115 300 L 100 480 L 300 480 L 285 300 L 280 180 L 260 120 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Collar -->
                <path d="M 175 120 L 155 145 L 200 165 L 245 145 L 225 120 Z" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Button placket -->
                <path d="M 195 165 L 195 320 L 205 320 L 205 165 Z" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="1.5"/>
                
                <!-- Buttons -->
                <circle cx="200" cy="185" r="3" fill="#444"/>
                <circle cx="200" cy="215" r="3" fill="#444"/>
                <circle cx="200" cy="245" r="3" fill="#444"/>
                <circle cx="200" cy="275" r="3" fill="#444"/>
                <circle cx="200" cy="305" r="3" fill="#444"/>
                
                <!-- Waist seam -->
                <path d="M 120 320 Q 200 325 280 320" stroke="#333" stroke-width="1.5" fill="none"/>
                
                <!-- Pleats -->
                <line x1="150" y1="325" x2="135" y2="470" stroke="#333" stroke-width="1"/>
                <line x1="170" y1="325" x2="160" y2="470" stroke="#333" stroke-width="1"/>
                <line x1="230" y1="325" x2="240" y2="470" stroke="#333" stroke-width="1"/>
                <line x1="250" y1="325" x2="265" y2="470" stroke="#333" stroke-width="1"/>
                
                <!-- Sleeves -->
                <path d="M 140 120 L 85 135 L 75 210 L 95 225 L 120 180 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                <path d="M 260 120 L 315 135 L 325 210 L 305 225 L 280 180 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Sleeve trim -->
                ${isTwoTone ? `
                    <path d="M 75 210 L 75 225 L 95 225 L 95 210 Z" fill="${accentColor}" stroke="#333" stroke-width="1"/>
                    <path d="M 325 210 L 325 225 L 305 225 L 305 210 Z" fill="${accentColor}" stroke="#333" stroke-width="1"/>
                ` : ''}
                
                <!-- Hem trim -->
                ${isTwoTone ? `
                    <path d="M 100 470 L 100 480 L 300 480 L 300 470 Z" fill="${accentColor}" stroke="#333" stroke-width="1"/>
                ` : ''}
                
                <!-- Logo placeholder -->
                <g id="logoContainer" transform="translate(145, 380)"></g>
            </svg>
        `;
    } else if (style === 'polo') {
        return `
            <svg width="400" height="600" viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg">
                <!-- Body (more fitted) -->
                <path d="M 145 120 L 125 180 L 120 400 L 135 490 L 265 490 L 280 400 L 275 180 L 255 120 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Collar -->
                <path d="M 180 120 L 162 148 L 200 175 L 238 148 L 220 120 Z" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Button placket -->
                <path d="M 195 175 L 195 280 L 205 280 L 205 175 Z" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="1.5"/>
                
                <!-- Buttons -->
                <circle cx="200" cy="195" r="3" fill="#444"/>
                <circle cx="200" cy="225" r="3" fill="#444"/>
                <circle cx="200" cy="255" r="3" fill="#444"/>
                
                <!-- Side darts -->
                <line x1="135" y1="250" x2="140" y2="350" stroke="#333" stroke-width="1"/>
                <line x1="265" y1="250" x2="260" y2="350" stroke="#333" stroke-width="1"/>
                
                <!-- Sleeves -->
                <path d="M 145 120 L 95 138 L 85 215 L 105 232 L 125 180 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                <path d="M 255 120 L 305 138 L 315 215 L 295 232 L 275 180 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Sleeve cuffs -->
                ${isTwoTone ? `
                    <path d="M 85 215 L 85 232 L 105 232 L 105 215 Z" fill="${accentColor}" stroke="#333" stroke-width="1"/>
                    <path d="M 315 215 L 315 232 L 295 232 L 295 215 Z" fill="${accentColor}" stroke="#333" stroke-width="1"/>
                ` : ''}
                
                <!-- Logo placeholder -->
                <g id="logoContainer" transform="translate(150, 340)"></g>
            </svg>
        `;
    } else if (style === 'button-shirt') {
        return `
            <svg width="400" height="600" viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg">
                <!-- Body -->
                <path d="M 140 120 L 120 180 L 115 410 L 135 510 L 265 510 L 285 410 L 280 180 L 260 120 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Collar -->
                <path d="M 172 120 L 152 138 L 167 156 L 200 142 Z" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="2"/>
                <path d="M 228 120 L 248 138 L 233 156 L 200 142 Z" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Button placket -->
                <rect x="190" y="156" width="20" height="240" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="1.5"/>
                
                <!-- Buttons -->
                <circle cx="200" cy="175" r="4" fill="#444"/>
                <circle cx="200" cy="210" r="4" fill="#444"/>
                <circle cx="200" cy="245" r="4" fill="#444"/>
                <circle cx="200" cy="280" r="4" fill="#444"/>
                <circle cx="200" cy="315" r="4" fill="#444"/>
                <circle cx="200" cy="350" r="4" fill="#444"/>
                
                <!-- Pocket -->
                <rect x="145" y="235" width="32" height="38" 
                      fill="none" stroke="#333" stroke-width="1.5" rx="3"/>
                
                <!-- Darts -->
                <line x1="140" y1="260" x2="145" y2="360" stroke="#333" stroke-width="1"/>
                <line x1="260" y1="260" x2="255" y2="360" stroke="#333" stroke-width="1"/>
                
                <!-- Sleeves -->
                <path d="M 140 120 L 80 148 L 70 270 L 95 288 L 120 180 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                <path d="M 260 120 L 320 148 L 330 270 L 305 288 L 280 180 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Cuffs -->
                ${isTwoTone ? `
                    <path d="M 70 270 L 70 288 L 95 288 L 95 270 Z" fill="${accentColor}" stroke="#333" stroke-width="1"/>
                    <path d="M 330 270 L 330 288 L 305 288 L 305 270 Z" fill="${accentColor}" stroke="#333" stroke-width="1"/>
                ` : ''}
                
                <!-- Logo placeholder -->
                <g id="logoContainer" transform="translate(145, 370)"></g>
            </svg>
        `;
    } else if (style === 'sweater') {
        return `
            <svg width="400" height="600" viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg">
                <!-- Body -->
                <path d="M 135 140 L 118 190 L 112 430 L 130 520 L 270 520 L 288 430 L 282 190 L 265 140 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Neck ribbing -->
                <ellipse cx="200" cy="140" rx="38" ry="19" 
                         fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="2"/>
                <ellipse cx="200" cy="145" rx="33" ry="14" fill="${primaryColor}"/>
                
                <!-- Bottom ribbing -->
                <rect x="130" y="505" width="140" height="15" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="1"/>
                <line x1="130" y1="510" x2="270" y2="510" stroke="#333" stroke-width="0.5"/>
                <line x1="130" y1="515" x2="270" y2="515" stroke="#333" stroke-width="0.5"/>
                
                <!-- Side shaping -->
                <path d="M 118 250 Q 115 350 130 500" stroke="#333" stroke-width="1" fill="none"/>
                <path d="M 282 250 Q 285 350 270 500" stroke="#333" stroke-width="1" fill="none"/>
                
                <!-- Sleeves -->
                <path d="M 135 140 L 72 168 L 62 310 L 85 330 L 118 190 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                <path d="M 265 140 L 328 168 L 338 310 L 315 330 L 282 190 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Sleeve cuffs -->
                <rect x="62" y="310" width="23" height="20" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="1"/>
                <rect x="315" y="310" width="23" height="20" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="1"/>
                
                <!-- Logo placeholder -->
                <g id="logoContainer" transform="translate(145, 390)"></g>
            </svg>
        `;
    }
    
    return '';
}

// Girls Back View
function renderGirlsBack(style, designType, primaryColor, accentColor) {
    const isTwoTone = designType === 'twotone';
    
    if (style === 'dress') {
        return `
            <svg width="400" height="600" viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg">
                <!-- Body -->
                <path d="M 140 120 L 120 180 L 115 300 L 100 480 L 300 480 L 285 300 L 280 180 L 260 120 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Collar back -->
                <rect x="178" y="120" width="44" height="14" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Back zipper -->
                <line x1="200" y1="134" x2="200" y2="360" stroke="#333" stroke-width="2"/>
                <line x1="195" y1="140" x2="205" y2="140" stroke="#333" stroke-width="1"/>
                <line x1="195" y1="160" x2="205" y2="160" stroke="#333" stroke-width="1"/>
                <line x1="195" y1="180" x2="205" y2="180" stroke="#333" stroke-width="1"/>
                <line x1="195" y1="200" x2="205" y2="200" stroke="#333" stroke-width="1"/>
                
                <!-- Waist seam -->
                <path d="M 120 320 Q 200 325 280 320" stroke="#333" stroke-width="1.5" fill="none"/>
                
                <!-- Pleats -->
                <line x1="150" y1="325" x2="135" y2="470" stroke="#333" stroke-width="1"/>
                <line x1="170" y1="325" x2="160" y2="470" stroke="#333" stroke-width="1"/>
                <line x1="230" y1="325" x2="240" y2="470" stroke="#333" stroke-width="1"/>
                <line x1="250" y1="325" x2="265" y2="470" stroke="#333" stroke-width="1"/>
                
                <!-- Sleeves -->
                <path d="M 140 120 L 85 135 L 75 210 L 95 225 L 120 180 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                <path d="M 260 120 L 315 135 L 325 210 L 305 225 L 280 180 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Sleeve trim -->
                ${isTwoTone ? `
                    <path d="M 75 210 L 75 225 L 95 225 L 95 210 Z" fill="${accentColor}" stroke="#333" stroke-width="1"/>
                    <path d="M 325 210 L 325 225 L 305 225 L 305 210 Z" fill="${accentColor}" stroke="#333" stroke-width="1"/>
                ` : ''}
                
                <!-- Hem trim -->
                ${isTwoTone ? `
                    <path d="M 100 470 L 100 480 L 300 480 L 300 470 Z" fill="${accentColor}" stroke="#333" stroke-width="1"/>
                ` : ''}
                
                <!-- Logo placeholder (back) -->
                <g id="logoContainer" transform="translate(145, 220)"></g>
            </svg>
        `;
    } else if (style === 'polo') {
        return `
            <svg width="400" height="600" viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg">
                <!-- Body -->
                <path d="M 145 120 L 125 180 L 120 400 L 135 490 L 265 490 L 280 400 L 275 180 L 255 120 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Collar back -->
                <rect x="180" y="120" width="40" height="14" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Center seam -->
                <line x1="200" y1="134" x2="200" y2="490" stroke="#333" stroke-width="1" stroke-dasharray="5,5"/>
                
                <!-- Sleeves -->
                <path d="M 145 120 L 95 138 L 85 215 L 105 232 L 125 180 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                <path d="M 255 120 L 305 138 L 315 215 L 295 232 L 275 180 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Sleeve cuffs -->
                ${isTwoTone ? `
                    <path d="M 85 215 L 85 232 L 105 232 L 105 215 Z" fill="${accentColor}" stroke="#333" stroke-width="1"/>
                    <path d="M 315 215 L 315 232 L 295 232 L 295 215 Z" fill="${accentColor}" stroke="#333" stroke-width="1"/>
                ` : ''}
                
                <!-- Logo placeholder (back) -->
                <g id="logoContainer" transform="translate(150, 210)"></g>
            </svg>
        `;
    } else if (style === 'button-shirt') {
        return `
            <svg width="400" height="600" viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg">
                <!-- Body -->
                <path d="M 140 120 L 120 180 L 115 410 L 135 510 L 265 510 L 285 410 L 280 180 L 260 120 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Collar back -->
                <rect x="176" y="120" width="48" height="17" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Yoke seam -->
                <path d="M 140 155 Q 200 160 260 155" stroke="#333" stroke-width="1.5" fill="none"/>
                
                <!-- Center pleat -->
                <line x1="200" y1="160" x2="200" y2="510" stroke="#333" stroke-width="1.5"/>
                <line x1="192" y1="160" x2="192" y2="390" stroke="#333" stroke-width="1" stroke-dasharray="3,3"/>
                <line x1="208" y1="160" x2="208" y2="390" stroke="#333" stroke-width="1" stroke-dasharray="3,3"/>
                
                <!-- Sleeves -->
                <path d="M 140 120 L 80 148 L 70 270 L 95 288 L 120 180 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                <path d="M 260 120 L 320 148 L 330 270 L 305 288 L 280 180 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Cuffs -->
                ${isTwoTone ? `
                    <path d="M 70 270 L 70 288 L 95 288 L 95 270 Z" fill="${accentColor}" stroke="#333" stroke-width="1"/>
                    <path d="M 330 270 L 330 288 L 305 288 L 305 270 Z" fill="${accentColor}" stroke="#333" stroke-width="1"/>
                ` : ''}
                
                <!-- Logo placeholder (back) -->
                <g id="logoContainer" transform="translate(145, 240)"></g>
            </svg>
        `;
    } else if (style === 'sweater') {
        return `
            <svg width="400" height="600" viewBox="0 0 400 600" xmlns="http://www.w3.org/2000/svg">
                <!-- Body -->
                <path d="M 135 140 L 118 190 L 112 430 L 130 520 L 270 520 L 288 430 L 282 190 L 265 140 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Neck ribbing back -->
                <ellipse cx="200" cy="140" rx="38" ry="17" 
                         fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Bottom ribbing -->
                <rect x="130" y="505" width="140" height="15" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="1"/>
                <line x1="130" y1="510" x2="270" y2="510" stroke="#333" stroke-width="0.5"/>
                <line x1="130" y1="515" x2="270" y2="515" stroke="#333" stroke-width="0.5"/>
                
                <!-- Center seam -->
                <line x1="200" y1="155" x2="200" y2="505" stroke="#333" stroke-width="1" stroke-dasharray="5,5"/>
                
                <!-- Sleeves -->
                <path d="M 135 140 L 72 168 L 62 310 L 85 330 L 118 190 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                <path d="M 265 140 L 328 168 L 338 310 L 315 330 L 282 190 Z" 
                      fill="${primaryColor}" stroke="#333" stroke-width="2"/>
                
                <!-- Sleeve cuffs -->
                <rect x="62" y="310" width="23" height="20" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="1"/>
                <rect x="315" y="310" width="23" height="20" 
                      fill="${isTwoTone ? accentColor : primaryColor}" stroke="#333" stroke-width="1"/>
                
                <!-- Logo placeholder (back) -->
                <g id="logoContainer" transform="translate(145, 240)"></g>
            </svg>
        `;
    }
    
    return '';
}

// Add logo to uniform
function addLogoToUniform() {
    const container = document.getElementById('logoContainer');
    if (!container) return;
    
    const { type, customImage, size } = state.logo;
    
    if (type === 'star') {
        container.innerHTML = `
            <svg width="${size}" height="${size}" viewBox="0 0 40 40">
                <path d="M20 5 L25 15 L36 16 L28 24 L30 35 L20 29 L10 35 L12 24 L4 16 L15 15 Z" 
                      fill="#FFD700" stroke="#333" stroke-width="1"/>
            </svg>
        `;
    } else if (type === 'shield') {
        container.innerHTML = `
            <svg width="${size}" height="${size}" viewBox="0 0 40 40">
                <path d="M20 5 L35 10 L35 20 Q35 30 20 35 Q5 30 5 20 L5 10 Z" 
                      fill="#1E3A8A" stroke="#FFD700" stroke-width="2"/>
                <text x="20" y="25" text-anchor="middle" fill="#FFD700" font-size="12" font-weight="bold">S</text>
            </svg>
        `;
    } else if (type === 'eagle') {
        container.innerHTML = `
            <svg width="${size}" height="${size}" viewBox="0 0 40 40">
                <circle cx="20" cy="20" r="15" fill="#7C2D12" stroke="#333" stroke-width="1"/>
                <path d="M20 12 L15 20 L20 18 L25 20 Z" fill="#FFD700"/>
                <circle cx="20" cy="22" r="3" fill="#FFD700"/>
            </svg>
        `;
    } else if (type === 'custom' && customImage) {
        container.innerHTML = `
            <image href="${customImage}" width="${size}" height="${size}" x="0" y="0"/>
        `;
    }
}

// Update summary panel
function updateSummary() {
    const { gender, view, style, designType, primaryColor, accentColor, logo } = state;
    
    // View
    const viewText = `${gender.charAt(0).toUpperCase() + gender.slice(1)} - ${view.charAt(0).toUpperCase() + view.slice(1)}`;
    document.getElementById('summaryView').textContent = viewText;
    
    // Style
    const styleNames = {
        'polo': 'Polo Shirt',
        'button-shirt': 'Button-up Shirt',
        'dress': 'Dress',
        'sweater': 'Sweater'
    };
    document.getElementById('summaryStyle').textContent = styleNames[style] || style;
    
    // Design type
    document.getElementById('summaryDesign').textContent = 
        designType === 'solid' ? 'Solid Color' : 'Two-Tone Design';
    
    // Colors
    document.getElementById('summaryPrimary').textContent = primaryColor;
    document.getElementById('swatchPrimary').style.background = primaryColor;
    
    if (designType === 'twotone') {
        document.getElementById('summaryAccent').textContent = accentColor;
        document.getElementById('swatchAccent').style.background = accentColor;
    }
    
    // Logo
    const logoNames = {
        'none': 'None',
        'star': 'Star',
        'shield': 'Shield',
        'eagle': 'Eagle',
        'custom': 'Custom Upload'
    };
    document.getElementById('summaryLogo').textContent = logoNames[logo.type] || 'None';
}

// Export design
function handleExport() {
    const svg = document.querySelector('#uniformDisplay svg');
    if (!svg) {
        alert('No design to export!');
        return;
    }
    
    // Clone the SVG
    const svgClone = svg.cloneNode(true);
    const svgData = new XMLSerializer().serializeToString(svgClone);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const svgUrl = URL.createObjectURL(svgBlob);
    
    // Create download link
    const downloadLink = document.createElement('a');
    downloadLink.href = svgUrl;
    downloadLink.download = `uniform-design-${state.gender}-${state.view}-${Date.now()}.svg`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    URL.revokeObjectURL(svgUrl);
    
    alert('Design exported successfully!');
}

