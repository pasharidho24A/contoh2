const mainText = document.getElementById("main-text");
class Mahasiswa {
  constructor(nama, nim, angkatan) {
    this.nama = nama;
    this.nim = nim;
    this.angkatan = angkatan;
  }
}

let mhs = new Mahasiswa("pasha", "123456", 2021);
mainText.innerText = mhs.nama
