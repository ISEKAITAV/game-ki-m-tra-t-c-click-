// Mã sinh viên: THAY bằng mã của bạn
var MA_SV = "MÃ SV CỦA BẠN";
var SIZE = 40; // đường kính mục tiêu (px), phải bằng width/height trong CSS

// Lấy các phần tử HTML theo id để điều khiển bằng JS
var arena = document.getElementById('arena');
var target = document.getElementById('target');
var msg = document.getElementById('msg');
var scoreEl = document.getElementById('score');
var timeEl = document.getElementById('time');
var startBtn = document.getElementById('startBtn');
var colorBtn = document.getElementById('colorBtn');
var playerBtn = document.getElementById('playerBtn');
var playerInfo = document.getElementById('playerInfo');
var timeSelect = document.getElementById('timeSelect');

// Biến trạng thái của trò chơi
var score = 0;         // điểm hiện tại
var time = 0;          // số giây còn lại
var running = false;   // true = đang chơi, false = chưa chơi/đã hết giờ
var countdown = null;  // lưu ID bộ đếm ngược (để dừng sau này)
var mover = null;      // lưu ID bộ đếm đổi vị trí mục tiêu

// Hàm đặt mục tiêu vào vị trí ngẫu nhiên trong arena
function moveTarget() {
  var maxLeft = arena.clientWidth - SIZE;   // left lớn nhất, trừ SIZE để mục tiêu không tràn mép phải
  var maxTop = arena.clientHeight - SIZE;   // top lớn nhất, trừ SIZE để không tràn mép dưới
  target.style.left = Math.floor(Math.random() * maxLeft) + 'px'; // left ngẫu nhiên từ 0 đến maxLeft
  target.style.top = Math.floor(Math.random() * maxTop) + 'px';   // top ngẫu nhiên từ 0 đến maxTop
}

// Hàm bật bộ đếm: cứ 1 giây đổi vị trí mục tiêu một lần
function startMover() {
  clearInterval(mover);                 // xóa bộ đếm cũ để tính lại 1 giây từ đầu
  mover = setInterval(moveTarget, 1000); // cứ 1000ms gọi moveTarget()
}

// Hàm bắt đầu trò chơi
function startGame() {
  score = 0;                              // đặt lại điểm về 0
  time = Number(timeSelect.value);        // lấy thời gian người chơi chọn, đổi chuỗi thành số
  running = true;                         // bật trạng thái đang chơi
  scoreEl.textContent = score;            // hiện điểm lên màn hình
  timeEl.textContent = time;              // hiện thời gian lên màn hình
  msg.style.display = 'none';             // ẩn thông báo hết giờ của ván trước
  startBtn.disabled = true;               // khóa nút Bắt đầu khi đang chơi
  timeSelect.disabled = true;             // khóa ô chọn thời gian khi đang chơi
  target.style.display = 'block';         // hiện mục tiêu
  moveTarget();                           // đặt mục tiêu vào vị trí đầu tiên
  startMover();                           // bắt đầu đổi vị trí mỗi 1 giây
  countdown = setInterval(function () {   // bộ đếm ngược chạy mỗi 1 giây
    time--;                               // giảm 1 giây
    timeEl.textContent = time;            // cập nhật hiển thị
    if (time <= 0) endGame();             // hết giờ thì kết thúc
  }, 1000);
}

// Hàm kết thúc trò chơi
function endGame() {
  running = false;                        // tắt trạng thái đang chơi (khóa việc tính điểm)
  clearInterval(countdown);               // dừng bộ đếm ngược
  clearInterval(mover);                   // dừng bộ đếm đổi vị trí
  target.style.display = 'none';          // ẩn mục tiêu
  msg.textContent = 'Hết giờ! Tổng điểm: ' + score; // ghi thông báo kèm tổng điểm
  msg.style.display = 'flex';             // hiện lớp phủ thông báo, che arena
  startBtn.disabled = false;              // mở lại nút Bắt đầu
  timeSelect.disabled = false;            // mở lại ô chọn thời gian
  startBtn.textContent = 'Chơi lại';      // đổi chữ nút
}

// Click vào mục tiêu: tính điểm
target.addEventListener('click', function () {
  if (!running) return;                   // game đã hết thì không tính điểm
  score++;                                // tăng điểm lên 1
  scoreEl.textContent = score;            // cập nhật điểm trên màn hình
  moveTarget();                           // đổi vị trí ngay lập tức
  startMover();                           // tính lại chu kỳ 1 giây
});

// Nút Bắt đầu
startBtn.addEventListener('click', startGame);

// Nút Đổi màu nền: tạo màu ngẫu nhiên cho arena
colorBtn.addEventListener('click', function () {
  var hue = Math.floor(Math.random() * 360);                      // góc màu ngẫu nhiên 0-359
  arena.style.backgroundColor = 'hsl(' + hue + ', 70%, 85%)';     // màu pastel nhạt, dễ nhìn mục tiêu đỏ
});

// Nút Người chơi: hiện mã sinh viên
playerBtn.addEventListener('click', function () {
  playerInfo.textContent = 'Mã sinh viên: ' + MA_SV;
});
