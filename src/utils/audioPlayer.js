class AmbientMusicPlayer {
  constructor() {
    // 🎵 HƯỚNG DẪN THAY NHẠC CỦA BẠN:
    // 1. Copy file nhạc của bạn (ví dụ: nhac-cua-toi.mp3) vào thư mục "public"
    // 2. Thay đổi tên file ở dòng dưới đây cho khớp với tên file nhạc của bạn
    this.audio = new Audio('/digiuatroirucro.mp4'); 
    
    this.audio.loop = true; // Lặp lại nhạc khi hết bài
    this.isPlaying = false;
  }

  start() {
    this.audio.play().catch(e => console.log("Lỗi phát nhạc:", e));
    this.isPlaying = true;
  }

  stop() {
    this.audio.pause();
    this.isPlaying = false;
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
    return this.isPlaying;
  }
}

export const ambientPlayer = new AmbientMusicPlayer();
