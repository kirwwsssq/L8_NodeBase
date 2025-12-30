async function loadData(url) {
    const result = {
        data: [],
        isLoading: true,
        error: null
    };

    try {
        const response = await fetch(url); 
        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
        result.data = await response.json();
    } catch (err) {
        result.error = err.message;
    } finally {
        result.isLoading = false;
    }

    return result;
}

module.exports = { loadData };