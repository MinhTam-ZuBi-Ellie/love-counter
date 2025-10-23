document.addEventListener('DOMContentLoaded', () => {
  function updateLoveTimer() {
    const daysElement = document.getElementById('love-days');
    if (daysElement) daysElement.textContent = '∞';

    const timeElement = document.getElementById('love-hours');
    if (timeElement) timeElement.textContent = '∞';

    document.title = 'Tình Yêu Vô Cực ❤️';
  }

  // Cập nhật mỗi giây (giữ hiệu ứng động nhẹ)
  setInterval(updateLoveTimer, 1000);
  updateLoveTimer();
});
