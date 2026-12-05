const BANK=(()=>{
const parse=(s)=>s.trim().split('\n').map(x=>x.split('|'));
const g1=parse(`Saat capek, aku paling ingin apa?|Tidur|Makan enak|Ditemani ngobrol|Sendirian
Kalau sedih, aku butuh apa?|Didengarkan|Solusi|Pelukan|Waktu sendiri
Hadiah paling menyenangkan?|Makanan|Barang incaran|Surat personal|Pengalaman bersama
Hari libur ideal?|Rebahan|Jalan-jalan|Produktif|Kulineran
Aku paling kesal kalau?|Dipotong saat bicara|Dibatalkan mendadak|Ditunggu lama|Barangku dipindah
Minuman favorit saat hangout?|Kopi|Teh|Jus|Minuman cokelat
Kalau lapar malam, aku memilih?|Mie|Nasi|Roti|Camilan
Aku lebih suka dihubungi lewat?|Telepon|Video call|Chat|Voice note
Saat stres aku biasanya?|Tidur|Bercerita|Menyibukkan diri|Makan
Liburan ideal?|Pantai|Gunung|Kota besar|Desa tenang
Aku paling suka cuaca?|Hujan|Cerah|Mendung|Dingin
Aku paling produktif kapan?|Pagi|Siang|Sore|Malam
Genre film favorit?|Komedi|Romansa|Thriller|Fantasi
Aku lebih takut apa?|Ketinggian|Serangga|Gelap|Laut dalam
Apa yang paling bikin aku merasa diperhatikan?|Diingat detail kecil|Diberi bantuan|Dipuji|Ditemani
Aku lebih memilih rumah dengan?|Taman|Dapur luas|Kamar nyaman|Ruang hobi
Saat belanja aku cenderung?|Riset dulu|Spontan|Cari diskon|Tunda terus
Acara ulang tahun ideal?|Makan berdua|Pesta kecil|Liburan|Tidak dirayakan besar
Aku paling sering lupa?|Letak barang|Jadwal|Membalas chat|Nama orang
Saat ada masalah aku lebih suka?|Langsung diskusi|Tenang dulu|Menulis|Mencari saran
Makanan penyelamat mood?|Mie|Ayam|Dessert|Seblak
Aku paling suka aroma?|Vanila|Bunga|Hujan|Kopi
Kalau bisa belajar skill baru?|Memasak|Bahasa|Musik|Olahraga
Tempat nongkrong favorit?|Kafe|Taman|Mall|Rumah
Aku paling suka kejutan?|Hadiah kecil|Kunjungan|Makanan|Rencana date
Saat perjalanan aku lebih suka?|Tidur|Dengar musik|Ngobrol|Lihat pemandangan
Aku memilih warna pakaian?|Netral|Pastel|Gelap|Cerah
Jika punya uang ekstra aku akan?|Menabung|Liburan|Belanja|Traktir orang
Aku paling suka jenis sarapan?|Nasi|Roti|Bubur|Tidak sarapan
Aku lebih suka foto seperti apa?|Candid|Formal|Selfie|Pemandangan
Aku paling terganggu oleh?|Suara keras|Ruangan berantakan|Panas|Bau menyengat
Kebiasaan saat bangun?|Cek HP|Minum|Mandi|Tidur lagi
Aku paling suka jam kencan?|Pagi|Siang|Sore|Malam
Hobi yang ingin lebih sering kulakukan?|Membaca|Olahraga|Menonton|Jalan-jalan
Aku lebih senang dipuji tentang?|Usaha|Penampilan|Ide|Kebaikan
Aku paling sering membeli camilan apa?
Apa nama makanan yang paling tidak kusukai?
Apa lagu yang sering ingin kudengarkan?
Apa satu barang yang selalu kubawa?
Apa satu tempat yang ingin kukunjungi?`);
const g2=parse(`Tersesat meski pakai Maps
Ketiduran saat telepon
Lapar tapi bingung mau makan apa
Beli barang lucu yang tidak diperlukan
Menangis karena film
Bertahan di zombie apocalypse
Tertawa di situasi serius
Bilang terserah tapi punya pilihan
Lupa menaruh HP
Membuat playlist untuk perjalanan
Paling banyak mengambil foto makanan
Membawa koper kebanyakan barang
Salah kirim stiker
Pesan menu yang sama setiap kali
Mengajak date dadakan
Menonton ulang serial favorit
Menyusun itinerary detail
Menghabiskan waktu memilih outfit
Mencoba makanan aneh
Memenangkan lomba karaoke
Mengadopsi kucing kalau bisa
Terlambat karena snooze
Berkenalan dengan orang asing
Menjadi detektif barang hilang
Membuat lelucon receh
Mengingat ulang tahun teman
Menghabiskan diskon tengah malam
Menjadi koki di rumah
Panik saat baterai 5 persen
Bikin meme dari foto pasangan
Berbicara dengan tanaman
Tertidur di bioskop
Menyimpan struk sebagai kenangan
Memesan dessert sebelum makanan utama
Mengubah rencana karena hujan
Menyelesaikan puzzle duluan
Bikin kejutan tanpa ketahuan
Menjadi pemandu wisata dadakan
Membawa camilan untuk semua orang
Menamai benda sehari-hari`);
const g3=parse(`Apa kesan pertamamu terhadap pasangan?
Apa makanan dari salah satu kencan awal yang kamu ingat?
Apa momen paling lucu bersama?
Apa hadiah pasangan yang paling kamu ingat?
Apa tempat paling berkesan bersama?
Apa panggilan unik yang pernah kalian gunakan?
Kapan kamu merasa paling disayang?
Apa kejadian memalukan yang lucu bersama?
Apa topik chat pertama yang kamu ingat?
Apa lagu yang mengingatkanmu pada hubungan ini?
Apa film yang pernah kalian bahas atau tonton bersama?
Apa outfit pasangan yang paling kamu ingat?
Apa kalimat pasangan yang paling membekas?
Apa tempat makan yang ingin dikunjungi lagi bersama?
Apa kejutan paling berkesan?
Apa kegiatan pertama yang kalian lakukan bersama?
Apa foto bersama yang paling kamu sukai?
Apa lelucon internal yang paling kamu ingat?
Apa momen ketika kalian tertawa paling keras?
Apa makanan yang pernah kalian bagi?
Apa percakapan malam yang paling kamu ingat?
Apa perjalanan yang paling menyenangkan?
Apa benda yang mengingatkanmu pada pasangan?
Apa kebiasaan pasangan yang pertama kamu sadari?
Apa pesan manis yang kamu ingat?
Apa momen sederhana yang terasa spesial?
Apa rencana bersama yang pernah kalian bahas?
Apa nama tempat pertama kalian bertemu secara langsung?
Apa game yang pernah kalian mainkan bersama?
Apa kejadian random dalam sebuah date?
Apa satu hal baru yang kamu pelajari dari pasangan?
Apa momen ketika pasangan membantu kamu?
Apa camilan yang sering muncul saat bersama?
Apa emoji yang mengingatkanmu pada pasangan?
Apa hal paling spontan yang pernah kalian lakukan?
Apa satu kenangan saat hujan atau cuaca buruk?
Apa topik yang paling sering bikin kalian tertawa?
Apa satu foto atau video yang sering kamu lihat lagi?
Apa satu pencapaian yang pernah kalian rayakan?
Apa momen yang ingin kamu ulang lagi?`);
const g5=parse(`Liburan impian?|Jepang|Swiss
Kekuatan super?|Teleportasi|Membaca pikiran
Kencan pilihan?|Dinner mewah|Road trip spontan
Mesin waktu?|Masa lalu|Masa depan
Mendadak kaya?|Beli rumah|Keliling dunia
Dunia film?|Harry Potter|Marvel
Makanan sebulan?|Manis|Asin
Pekerjaan sehari?|Artis|Pengusaha
Hidup setahun?|Kota futuristik|Pulau tenang
Bebas biaya selamanya?|Makanan|Transportasi
Peliharaan fantasi?|Naga mini|Kucing ajaib
Bisa menguasai satu hal?|Semua bahasa|Semua alat musik
Pesta kostum?|Alien|Dinosaurus
Hadiah ajaib?|Buku tak habis|Lemari tak habis
Pilih kendaraan?|Karpet terbang|Mobil transparan
Kencan absurd?|Museum hantu lucu|Kafe robot
Satu kemampuan?|Tidak perlu tidur|Tidak pernah antre
Rumah impian?|Rumah pohon|Rumah bawah laut
Pilih cuaca abadi?|Musim semi|Musim gugur
Makan malam?|Pizza raksasa|Sushi tak terbatas
Jika jadi karakter game?|Healer|Explorer
Hidup tanpa satu hal?|Media sosial|Dessert
Pilih festival?|Musik|Kuliner
Punya robot untuk?|Beres-beres|Masak
Pilih satu tiket?|Konser favorit|Final pertandingan favorit
Berkomunikasi dengan?|Hewan|Tumbuhan
Kencan virtual?|Masak bareng|Main game bareng
Bisa mengingat sempurna?|Nama orang|Semua lagu
Weekend dadakan?|Camping|Staycation
Punya studio?|Seni|Film
Pilih bisnis kecil?|Toko buku|Kedai kopi
Pilih pintu ajaib?|Ke pantai|Ke pegunungan
Bebas belajar?|Menari|Fotografi
Pilih makanan gratis?|Es krim|Kentang goreng
Kota untuk tinggal?|Kota kanal|Kota bersalju
Pilih gadget ajaib?|Baterai abadi|Internet super cepat
Kado misterius?|Kotak kecil|Kotak besar
Hidup dalam cerita?|Petualangan|Komedi romantis
Pilih malam spesial?|Bintang di atap|Film di sofa
Kalau bisa punya satu memori dalam video?|Pertemuan awal|Momen paling lucu`);
const pairs=[
[['Berapa 7 × 8 − 6?','50','48','56','62'],['Berapa 9 × 6 − 7?','47','45','54','61']],
[['Lanjutkan pola: 2, 6, 18, 54, …','162','108','72','216'],['Lanjutkan pola: 3, 9, 27, 81, …','243','162','108','324']],
[['Ada 5 apel, kamu mengambil 2. Berapa yang kamu pegang?','2','3','5','7'],['Ada 7 permen, kamu mengambil 3. Berapa yang kamu pegang?','3','4','7','10']],
[['Tebak kata: 🐝 + 🍯','Madu lebah','Susu sapi','Teh manis','Roti bakar'],['Tebak kata: 🐄 + 🥛','Susu sapi','Madu lebah','Es teh','Kopi susu']],
[['Susun huruf: K U B U','BUKU','KUBU','KUKU','BUBU'],['Susun huruf menjadi benda untuk duduk: S I K U R','KURSI','SUKRI','RUSIK','KIRUS']],
[['Cari yang berbeda: ● ● ● ◉ ● ●','4','2','5','6'],['Cari yang berbeda: ◆ ◆ ◇ ◆ ◆ ◆','3','2','4','6']],
[['Planet terbesar di tata surya?','Jupiter','Mars','Bumi','Venus'],['Planet terdekat dari Matahari?','Merkurius','Venus','Bumi','Mars']],
[['Ingat urutan selama 3 detik!|🍎 🌙 ⭐ 🐱','🌙','🍎','⭐','🐱','memory','Apa simbol kedua?'],['Ingat urutan selama 3 detik!|🌵 🍋 🐟 🎈','🍋','🌵','🐟','🎈','memory','Apa simbol kedua?']],
[['Semua kucing adalah mamalia. Mimi kucing. Mimi adalah?','Mamalia','Burung','Ikan','Reptil'],['Semua mawar adalah tumbuhan. X adalah mawar. X adalah?','Tumbuhan','Hewan','Mineral','Jamur']],
[['Jam 09.45 ditambah 40 menit menjadi?','10.25','10.15','10.35','09.85'],['Jam 13.35 ditambah 50 menit menjadi?','14.25','14.15','14.35','13.85']],
[['25% dari 80 adalah?','20','25','40','15'],['25% dari 120 adalah?','30','25','40','60']],
[['Pola: 1, 4, 9, 16, …','25','20','24','32'],['Pola: 4, 9, 16, 25, …','36','30','32','40']],
[['Jika kamu menyalip pelari posisi kedua, kamu di posisi?','Kedua','Pertama','Ketiga','Keempat'],['Jika kamu menyalip pelari posisi ketiga, kamu di posisi?','Ketiga','Kedua','Pertama','Keempat']],
[['Tebak kata: 🌧️ + ☂️','Payung hujan','Topi matahari','Sepatu roda','Kipas angin'],['Tebak kata: 🍚 + 🔥 + 🍳','Nasi goreng','Es krim','Roti tawar','Sop buah']],
[['Susun huruf menjadi buah: P E L A','APEL','LEPA','PELA','ELAP'],['Susun huruf menjadi buah: R U K J E','JERUK','KURJE','REJUK','JUKER']],
[['Cari yang berbeda: 8 8 8 8 3 8','5','2','3','6'],['Cari yang berbeda: B B B R B B','4','1','3','5']],
[['Benua terbesar?','Asia','Afrika','Eropa','Australia'],['Samudra terbesar?','Pasifik','Atlantik','Hindia','Arktik']],
[['Ingat urutan selama 3 detik!|🐶 🍇 🚗 🌻','🚗','🐶','🍇','🌻','memory','Apa simbol ketiga?'],['Ingat urutan selama 3 detik!|🍒 🐼 🚲 🌊','🚲','🍒','🐼','🌊','memory','Apa simbol ketiga?']],
[['A lebih tinggi dari B, B lebih tinggi dari C. Siapa terpendek?','C','A','B','Tidak tahu'],['X lebih berat dari Y, Y lebih berat dari Z. Siapa teringan?','Z','X','Y','Tidak tahu']],
[['3 lusin telur dikurangi 5, tersisa?','31','36','29','25'],['4 lusin telur dikurangi 7, tersisa?','41','48','39','35']]
];
// Make the first scrambled-word item unambiguous.
pairs[4][0][0]='Susun huruf menjadi benda untuk membaca: K U B U';
return {g1,g2,g3,g5,pairs};})();
if(typeof module!=='undefined')module.exports=BANK;
