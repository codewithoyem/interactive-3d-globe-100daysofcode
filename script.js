const markers = document.querySelectorAll('.marker');
const infoBox = document.getElementById('info');

markers.forEach(marker => {
  marker.addEventListener('click', () => {
    infoBox.textContent = `📍 You clicked on: ${marker.title}`;
  });
});
