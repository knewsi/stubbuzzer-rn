const baseUrl = 'https://buzzer.knewstubb.uk/api/';
export async function doAPICall(method : string, body? : JSON) {    
    try {
        const resp = await fetch(`https://buzzer.knewstubb.uk/api/${method}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        const data = await resp.json().catch(() => null);
        console.log('API response', data);
    } catch (err) {
        console.warn('API call failed', err);
    }
}