const sensorBtn = document.getElementById('sensor-btn');
const statusMessage = document.getElementById('status-message');

sensorBtn.addEventListener('click', function() {
    statusMessage.textContent = "ALERT: Motion detected in the target area!";
    statusMessage.style.color = "#e74c3c"; 
});