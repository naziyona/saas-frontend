const API_URL = 'https://naziyona.pythonanywhere.com/hello';

async function sendRequest() {
    const username = document.querySelector('#usernameInput').value.trim();
    const responseDiv = document.querySelector('#response');
    
    if (!username) {
        responseDiv.innerHTML = '❌ Введите имя!';
        return;
    }
    
    responseDiv.innerHTML = '⏳ Отправка...';
    
    try {
        const response = await fetch(`${API_URL}?username=${encodeURIComponent(username)}`);
        const data = await response.json();
        responseDiv.innerHTML = `✨ ${data.message} ✨`;
        document.querySelector('#usernameInput').value = '';
    } catch(err) {
        responseDiv.innerHTML = '❌ Ошибка соединения с сервером';
        console.error(err);
    }
}

document.querySelector('#usernameInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') sendRequest();
});