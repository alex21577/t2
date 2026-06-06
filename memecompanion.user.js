// ==UserScript==
// @name         Meme TA Mobile Suite
// @namespace    MemeTA
// @version      1.0
// @description  Injects interactive trading markup blocks into DEX Screener.
// @match        https://dexscreener.com/*
// @run-at       document-end
// ==/UserScript==

setTimeout(() => {
    if (document.getElementById('meme-mobile-suite')) return;
    
    const el = document.createElement('div');
    el.id = 'meme-mobile-suite';
    el.style.cssText = 'position:fixed;bottom:10px;right:10px;z-index:999999;background:#141722;border:1px solid #2a2e39;border-radius:10px;width:260px;font-family:-apple-system,sans-serif;color:#fff;box-shadow:0 8px 24px rgba(0,0,0,0.6);font-size:11px;overflow:hidden;';
    
    el.innerHTML = `
        <div id="meme-suite-header" style="background:#1e2230;padding:8px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;border-bottom:1px solid #2a2e39;font-weight:bold;color:#00ffcc;">
            <span>🎯 Meme TA Interactive</span>
            <span id="meme-toggle-btn" style="font-size:9px;background:#2a2e39;padding:2px 6px;border-radius:4px;color:#fff;">HIDE</span>
        </div>
        <div id="meme-suite-body" style="padding:8px;display:block;max-height:320px;overflow-y:auto;">
            <div style="margin-bottom:8px;">
                <input type="number" id="meme-input-res" placeholder="Resistance (e.g. 65000)" style="width:100%;background:#1e2230;border:1px solid #363c4e;color:#ff3366;padding:5px;border-radius:4px;margin-bottom:4px;font-size:11px;box-sizing:border-box;">
                <input type="number" id="meme-input-sup" placeholder="Support Floor (e.g. 40000)" style="width:100%;background:#1e2230;border:1px solid #363c4e;color:#00ff88;padding:5px;border-radius:4px;margin-bottom:4px;font-size:11px;box-sizing:border-box;">
                <button id="meme-calc-btn" style="width:100%;background:#00ffcc;color:#141722;border:none;padding:5px;border-radius:4px;font-weight:bold;font-size:11px;">Map Setup Boundaries</button>
                <div id="meme-risk-result" style="margin-top:6px;padding:6px;background:#1e2230;border-radius:4px;display:none;font-size:10px;line-height:1.4;"></div>
            </div>
            <hr style="border:0;border-top:1px solid #2a2e39;margin:6px 0;">
            <div style="background:#1c2030;padding:6px;border-radius:4px;border-left:3px solid #00ff88;margin-bottom:4px;">
                <strong>🚀 Rocket Phase:</strong> Pullbacks to <strong>0.382 - 0.50</strong> are key.
            </div>
            <div style="background:#1c2030;padding:6px;border-radius:4px;border-left:3px solid #ffaa00;">
                <strong>📉 Cooling Phase:</strong> Wait for macro <strong>0.618 / structural floor (~40k)</strong>.
            </div>
        </div>`;
        
    document.body.appendChild(el);

    const header = document.getElementById('meme-suite-header');
    const body = document.getElementById('meme-suite-body');
    const toggleBtn = document.getElementById('meme-toggle-btn');
    header.addEventListener('click', () => {
        if (body.style.display === 'none') {
            body.style.display = 'block';
            toggleBtn.innerText = 'HIDE';
        } else {
            body.style.display = 'none';
            toggleBtn.innerText = 'SHOW';
        }
    });

    document.getElementById('meme-calc-btn').addEventListener('click', () => {
        const res = parseFloat(document.getElementById('meme-input-res').value);
        const sup = parseFloat(document.getElementById('meme-input-sup').value);
        const resResult = document.getElementById('meme-risk-result');
        
        if (!res || !sup) {
            resResult.style.display = 'block';
            resResult.innerHTML = '<span style="color:#ff3366;">Enter both targets!</span>';
            return;
        }
        
        const range = res - sup;
        const mid = sup + (range * 0.5);
        const goldenLow = sup + (range * 0.382);
        const goldenHigh = sup + (range * 0.5);
        
        resResult.style.display = 'block';
        resResult.innerHTML = `
            <span style="color:#ff3366;">🛑 Wall (Res): ${res.toLocaleString()}</span><br>
            <span style="color:#ffaa00;">⚖️ Mid (0.50): ${mid.toLocaleString()}</span><br>
            <span style="color:#00ff88;">💎 Entry Belt: ${goldenLow.toLocaleString()} - ${goldenHigh.toLocaleString()}</span><br>
            <span style="color:#00ffcc;">🧱 Floor (Sup): ${sup.toLocaleString()}</span>
        `;
    });
}, 3000);
