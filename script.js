// 1. Lấy cái nút từ bên HTML sang để xử lý
let mybutton = document.getElementById("btnLenDau");

// 2. Lắng nghe sự kiện cuộn chuột của toàn bộ trang web
window.onscroll = function() {
    hienNutLen();
};

// Hàm kiểm tra vị trí để hiện/ẩn nút
function hienNutLen() {
    // Nếu cuộn xuống quá 20px thì hiện nút
    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        mybutton.style.display = "block";
    } else {
        // Nếu đang ở trên cùng thì ẩn nút đi
        mybutton.style.display = "none";
    }
}

// 3. Hàm chạy khi bấm vào nút (được gọi bên HTML: onclick="lenDauTrang()")
function lenDauTrang() {
    // Cuộn lên trên cùng (Toạ độ top: 0)
    // behavior: 'smooth' giúp cuộn mượt mà thay vì nhảy bụp một cái
    window.scrollTo({top: 0, behavior: 'smooth'});
}