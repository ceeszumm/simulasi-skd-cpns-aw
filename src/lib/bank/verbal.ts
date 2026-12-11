// Bank soal Verbal: sinonim, antonim, dan analogi.
// Data berupa pasangan kata statis — urutan array TIDAK BOLEH diubah
// (ID soal bergantung pada posisi agar rotasi soal konsisten).

import type { Question } from "../questions";
import { mulberry32, rngShuffle, type Rnd } from "./rng";

interface Pair {
  w: string; // kata
  p: string; // pasangan (sinonim / antonim)
}

// ---------- SINONIM ----------
const SINONIM: Pair[] = [
  { w: "abadi", p: "kekal" },
  { w: "akurat", p: "tepat" },
  { w: "ambigu", p: "bermakna ganda" },
  { w: "amnesti", p: "pengampunan" },
  { w: "anonim", p: "tidak dikenal" },
  { w: "anomali", p: "penyimpangan" },
  { w: "apatis", p: "tidak peduli" },
  { w: "arif", p: "bijaksana" },
  { w: "asas", p: "dasar" },
  { w: "assertif", p: "tegas" },
  { w: "atribut", p: "ciri khas" },
  { w: "auditori", p: "pendengaran" },
  { w: "babad", p: "sejarah" },
  { w: "baku", p: "standar" },
  { w: "basi", p: "tidak segar" },
  { w: "bengis", p: "galak" },
  { w: "berita", p: "kabar" },
  { w: "binasa", p: "hancur" },
  { w: "bocah", p: "anak kecil" },
  { w: "bonafid", p: "jujur" },
  { w: "brutal", p: "buas" },
  { w: "bubar", p: "cerai" },
  { w: "bugil", p: "telanjang" },
  { w: "butuh", p: "perlu" },
  { w: "dekrit", p: "keputusan" },
  { w: "defisit", p: "kekurangan" },
  { w: "delegasi", p: "perwakilan" },
  { w: "denyut", p: "detak" },
  { w: "depresi", p: "kemurungan" },
  { w: "deskripsi", p: "gambaran" },
  { w: "deteksi", p: "penemuan" },
  { w: "devosi", p: "pengabdian" },
  { w: "diksi", p: "pilihan kata" },
  { w: "difabel", p: "penyandang disabilitas" },
  { w: "durjana", p: "jahat" },
  { w: "efektif", p: "berhasil" },
  { w: "efisien", p: "hemat" },
  { w: "elegan", p: "anggun" },
  { w: "embargo", p: "larangan" },
  { w: "emosi", p: "perasaan" },
  { w: "energi", p: "tenaga" },
  { w: "enigma", p: "teka-teki" },
  { w: "eskalasi", p: "peningkatan" },
  { w: "evaluasi", p: "penilaian" },
  { w: "eksplisit", p: "jelas" },
  { w: "faktor", p: "penyebab" },
  { w: "fiktif", p: "khayalan" },
  { w: "final", p: "akhir" },
  { w: "formal", p: "resmi" },
  { w: "fungsi", p: "kegunaan" },
  { w: "gejala", p: "tanda" },
  { w: "gempar", p: "heboh" },
  { w: "getir", p: "pahit" },
  { w: "global", p: "sedunia" },
  { w: "gugup", p: "cemas" },
  { w: "hakiki", p: "sejati" },
  { w: "halimunan", p: "bersembunyi" },
  { w: "hambar", p: "tawar" },
  { w: "harmonis", p: "serasi" },
  { w: "hierarki", p: "tingkatan" },
  { w: "hipotesis", p: "dugaan" },
  { w: "homogen", p: "serba sama" },
  { w: "humor", p: "lelucon" },
  { w: "identik", p: "sama" },
  { w: "imbau", p: "anjur" },
  { w: "imigran", p: "pendatang" },
  { w: "implisit", p: "tersirat" },
  { w: "impuls", p: "dorongan" },
  { w: "inisiatif", p: "prakarsa" },
  { w: "inovasi", p: "pembaruan" },
  { w: "insentif", p: "pemicu" },
  { w: "insiden", p: "peristiwa" },
  { w: "inspeksi", p: "pemeriksaan" },
  { w: "instrumen", p: "alat" },
  { w: "intelektual", p: "cendekia" },
  { w: "investasi", p: "penanaman modal" },
  { w: "isu", p: "persoalan" },
  { w: "istirahat", p: "rehat" },
  { w: "item", p: "hitam" },
  { w: "jahil", p: "usil" },
  { w: "jelas", p: "terang" },
  { w: "jenuh", p: "bosan" },
  { w: "kahar", p: "besar" },
  { w: "karam", p: "tenggelam" },
  { w: "kartis", p: "pemilih" },
  { w: "kawanan", p: "kelompok" },
  { w: "kejam", p: "zalim" },
  { w: "keliru", p: "salah" },
  { w: "kemerosotan", p: "kemunduran" },
  { w: "kendali", p: "kontrol" },
  { w: "kental", p: "pekat" },
  { w: "keseleo", p: "terkilir" },
  { w: "ketat", p: "rapat" },
  { w: "kiblat", p: "acuan" },
  { w: "kolaborasi", p: "kerja sama" },
  { w: "konflik", p: "pertentangan" },
  { w: "konkret", p: "nyata" },
  { w: "konsumen", p: "pembeli" },
  { w: "kualitas", p: "mutu" },
  { w: "kurnia", p: "anugerah" },
  { w: "labil", p: "goyah" },
  { w: "lagak", p: "gaya" },
  { w: "lalai", p: "lengah" },
  { w: "lantang", p: "nyaring" },
  { w: "lapang", p: "luas" },
  { w: "lega", p: "longgar" },
  { w: "legendaris", p: "termasyhur" },
  { w: "leluasa", p: "bebas" },
  { w: "lentur", p: "luwes" },
  { w: "lesu", p: "lelah" },
  { w: "letih", p: "lelah" },
  { w: "litigasi", p: "perkara hukum" },
  { w: "logis", p: "masuk akal" },
  { w: "magis", p: "sakti" },
  { w: "malar", p: "kekal" },
  { w: "manifestasi", p: "perwujudan" },
  { w: "manipulasi", p: "tipu daya" },
  { w: "marginal", p: "pinggiran" },
  { w: "memadai", p: "cukup" },
  { w: "meninggal", p: "wafat" },
  { w: "merdeka", p: "bebas" },
  { w: "mesra", p: "akrab" },
  { w: "metafora", p: "kiasan" },
  { w: "mobilitas", p: "perpindahan" },
  { w: "modern", p: "kekinian" },
  { w: "monoton", p: "datar" },
  { w: "motivasi", p: "rangsang" },
  { w: "mulia", p: "agung" },
  { w: "murni", p: "bersih" },
  { w: "mutakhir", p: "terbaru" },
  { w: "misterius", p: "rahasia" },
  { w: "nasib", p: "takdir" },
  { w: "natural", p: "alami" },
  { w: "netral", p: "tidak berpihak" },
  { w: "niscaya", p: "pasti" },
  { w: "nomaden", p: "pengembara" },
  { w: "nostalgia", p: "kerinduan" },
  { w: "nuansa", p: "rona" },
  { w: "okupasi", p: "pendudukan" },
  { w: "oportunitas", p: "kesempatan" },
  { w: "orisinal", p: "asli" },
  { w: "otonomi", p: "kewenangan" },
  { w: "ombak", p: "gelombang" },
  { w: "paralel", p: "sejajar" },
  { w: "partisipasi", p: "keikutsertaan" },
  { w: "pasif", p: "tidak aktif" },
  { w: "pasrah", p: "menyerah" },
  { w: "pelik", p: "rumit" },
  { w: "pemantik", p: "pemicu" },
  { w: "perdana", p: "pertama" },
  { w: "permanen", p: "tetap" },
  { w: "pionir", p: "pelopor" },
  { w: "presisi", p: "kecermatan" },
  { w: "primer", p: "utama" },
  { w: "probabilitas", p: "kemungkinan" },
  { w: "prosedur", p: "tata cara" },
  { w: "proyeksi", p: "perkiraan" },
  { w: "pulih", p: "sembuh" },
  { w: "purba", p: "kuno" },
  { w: "purwaka", p: "pengantar" },
];

// ---------- ANTONIM ----------
const ANTONIM: Pair[] = [
  { w: "abadi", p: "fana" },
  { w: "akibat", p: "sebab" },
  { w: "aktif", p: "pasif" },
  { w: "aman", p: "bahaya" },
  { w: "atas", p: "bawah" },
  { w: "awal", p: "akhir" },
  { w: "bagus", p: "buruk" },
  { w: "bahagia", p: "derita" },
  { w: "baru", p: "lama" },
  { w: "basah", p: "kering" },
  { w: "beda", p: "sama" },
  { w: "belakang", p: "depan" },
  { w: "benar", p: "salah" },
  { w: "bersih", p: "kotor" },
  { w: "besok", p: "kemarin" },
  { w: "besar", p: "kecil" },
  { w: "binasa", p: "lestari" },
  { w: "bodoh", p: "pintar" },
  { w: "bosan", p: "tertarik" },
  { w: "buka", p: "tutup" },
  { w: "bukit", p: "lembah" },
  { w: "cair", p: "beku" },
  { w: "cakep", p: "jelek" },
  { w: "ceper", p: "tinggi" },
  { w: "cepat", p: "lambat" },
  { w: "dahulu", p: "kemudian" },
  { w: "datang", p: "pergi" },
  { w: "dekat", p: "jauh" },
  { w: "dingin", p: "hangat" },
  { w: "duduk", p: "berdiri" },
  { w: "duka", p: "sukacita" },
  { w: "dulu", p: "kini" },
  { w: "fakir", p: "kaya" },
  { w: "gampang", p: "sulit" },
  { w: "ganjil", p: "genap" },
  { w: "gemuk", p: "kurus" },
  { w: "gerak", p: "diam" },
  { w: "gila", p: "waras" },
  { w: "gugup", p: "tenang" },
  { w: "halus", p: "kasar" },
  { w: "hancur", p: "utuh" },
  { w: "hina", p: "mulia" },
  { w: "indah", p: "jelek" },
  { w: "jahat", p: "baik" },
  { w: "jawab", p: "bertanya" },
  { w: "jernih", p: "keruh" },
  { w: "jinak", p: "liar" },
  { w: "jujur", p: "licik" },
  { w: "kabur", p: "jelas" },
  { w: "kanan", p: "kiri" },
  { w: "kaya", p: "miskin" },
  { w: "keras", p: "lunak" },
  { w: "khusus", p: "umum" },
  { w: "kuno", p: "modern" },
  { w: "labil", p: "stabil" },
  { w: "lancar", p: "tersendat" },
  { w: "langka", p: "umum" },
  { w: "lapar", p: "kenyang" },
  { w: "lawas", p: "baru" },
  { w: "lega", p: "sempit" },
  { w: "lelah", p: "bugar" },
  { w: "lembut", p: "kasar" },
  { w: "lenyap", p: "muncul" },
  { w: "letih", p: "bugar" },
  { w: "luar", p: "dalam" },
  { w: "lucu", p: "muram" },
  { w: "lupa", p: "ingat" },
  { w: "lembap", p: "kering" },
  { w: "manis", p: "pahit" },
  { w: "masuk", p: "keluar" },
  { w: "mati", p: "hidup" },
  { w: "meluas", p: "menyempit" },
  { w: "mentah", p: "matang" },
  { w: "muda", p: "tua" },
  { w: "naik", p: "turun" },
  { w: "nyata", p: "khayal" },
  { w: "panas", p: "dingin" },
  { w: "pandai", p: "bodoh" },
  { w: "pasang", p: "surut" },
  { w: "pasti", p: "ragu" },
  { w: "pekat", p: "encer" },
  { w: "pemalu", p: "berani" },
  { w: "penuh", p: "kosong" },
  { w: "pinggir", p: "pusat" },
  { w: "petang", p: "pagi" },
  { w: "plural", p: "tunggal" },
  { w: "rapat", p: "renggang" },
  { w: "rapi", p: "berantakan" },
  { w: "ringan", p: "berat" },
  { w: "sehat", p: "sakit" },
  { w: "sejuk", p: "gerah" },
  { w: "sempit", p: "lapang" },
  { w: "senyap", p: "riuh" },
  { w: "sepi", p: "ramai" },
  { w: "setia", p: "khianat" },
  { w: "siang", p: "malam" },
  { w: "sibuk", p: "santai" },
  { w: "solid", p: "rapuh" },
  { w: "suci", p: "najis" },
  { w: "sukarela", p: "terpaksa" },
  { w: "tajam", p: "tumpul" },
  { w: "takut", p: "berani" },
  { w: "tarik", p: "dorong" },
  { w: "tegas", p: "bimbang" },
  { w: "tepat", p: "meleset" },
  { w: "terang", p: "gelap" },
  { w: "tunduk", p: "membangkang" },
  { w: "utara", p: "selatan" },
  { w: "utuh", p: "pecah" },
  { w: "wajar", p: "aneh" },
  { w: "yakin", p: "ragu" },
  { w: "janggal", p: "wajar" },
  { w: "kaku", p: "luwes" },
  { w: "sempurna", p: "cacat" },
  { w: "inti", p: "pinggir" },
  { w: "padat", p: "jarang" },
  { w: "jarang", p: "sering" },
  { w: "malas", p: "rajin" },
  { w: "pelan", p: "cepat" },
  { w: "tinggi", p: "rendah" },
  { w: "tebal", p: "tipis" },
  { w: "timur", p: "barat" },
  { w: "tolak", p: "terima" },
  { w: "ujung", p: "pangkal" },
  { w: "lebar", p: "sempit" },
];

// ---------- ANALOGI ----------
// [a, b, c, d, relasi]
type Ana = [string, string, string, string, string];

const ANALOGI: Ana[] = [
  // alat dan fungsinya
  ["pisau", "memotong", "sapu", "menyapu", "alat dan fungsinya"],
  ["pisau", "memotong", "palu", "memukul", "alat dan fungsinya"],
  ["ember", "menyiram", "sendok", "menyuap", "alat dan fungsinya"],
  ["gunting", "menggunting", "obeng", "memutar", "alat dan fungsinya"],
  ["obor", "menerangi", "kipas", "menyejukkan", "alat dan fungsinya"],
  ["payung", "menaungi", "bantal", "menopang", "alat dan fungsinya"],
  ["setrika", "menggosok", "kompor", "memasak", "alat dan fungsinya"],
  ["kompor", "memasak", "kulkas", "mendinginkan", "alat dan fungsinya"],
  ["pena", "menulis", "penghapus", "menghapus", "alat dan fungsinya"],
  ["penghapus", "menghapus", "krayon", "mewarnai", "alat dan fungsinya"],
  ["sabun", "mencuci", "sikat", "menggosok", "alat dan fungsinya"],
  ["kunci", "membuka", "gembok", "mengunci", "alat dan fungsinya"],
  ["magnet", "menarik", "kamera", "merekam", "alat dan fungsinya"],
  ["cermin", "memantulkan", "timbangan", "menimbang", "alat dan fungsinya"],
  // benda dan tempatnya
  ["pesawat", "hanggar", "kapal", "dermaga", "benda dan tempatnya"],
  ["mobil", "garasi", "burung", "sarang", "benda dan tempatnya"],
  ["burung", "sarang", "kuda", "kandang", "benda dan tempatnya"],
  ["ayam", "kandang", "obat", "apotek", "benda dan tempatnya"],
  ["pasien", "rumah sakit", "siswa", "sekolah", "benda dan tempatnya"],
  ["siswa", "sekolah", "pekerja", "kantor", "benda dan tempatnya"],
  ["uang", "bank", "padi", "lumbung", "benda dan tempatnya"],
  ["nasi", "piring", "air", "gelas", "benda dan tempatnya"],
  ["teh", "cangkir", "sup", "mangkuk", "benda dan tempatnya"],
  ["buku", "rak", "arsip", "lemari", "benda dan tempatnya"],
  // sebab dan akibat
  ["hujan", "banjir", "kemarau", "kekeringan", "sebab dan akibat"],
  ["api", "asap", "kelalaian", "kecelakaan", "sebab dan akibat"],
  ["belajar", "lulus", "kerja", "gaji", "sebab dan akibat"],
  ["kerja", "gaji", "latihan", "juara", "sebab dan akibat"],
  ["benih", "pohon", "telur", "ayam", "sebab dan akibat"],
  ["gagal", "kecewa", "lulus", "senang", "sebab dan akibat"],
  ["panas", "keringat", "dingin", "menggigil", "sebab dan akibat"],
  ["olahraga", "bugar", "makan", "kenyang", "sebab dan akibat"],
  // bagian dan keseluruhan
  ["roda", "mobil", "halaman", "buku", "bagian dan keseluruhan"],
  ["jari", "tangan", "ranting", "pohon", "bagian dan keseluruhan"],
  ["kata", "kalimat", "kalimat", "paragraf", "satuan yang saling menyusun"],
  ["daun", "pohon", "gigi", "sisir", "bagian dan keseluruhan"],
  ["sayap", "burung", "sirip", "ikan", "bagian dan keseluruhan"],
  ["paru-paru", "tubuh", "tunas", "bambu", "bagian dan keseluruhan"],
  // benda dan bahan dasarnya
  ["gelang", "emas", "cangkir", "porselen", "benda dan bahan dasarnya"],
  ["kemeja", "kain", "sepatu", "kulit", "benda dan bahan dasarnya"],
  ["roti", "tepung", "tahu", "kedelai", "benda dan bahan dasarnya"],
  ["ban", "karet", "kabel", "tembaga", "benda dan bahan dasarnya"],
  // lawan kata
  ["panas", "dingin", "tinggi", "rendah", "lawan kata"],
  ["terang", "gelap", "kaya", "miskin", "lawan kata"],
  ["kuat", "lemah", "cepat", "lambat", "lawan kata"],
  ["bersih", "kotor", "rajin", "malas", "lawan kata"],
  // alat dan penggunanya
  ["dokter", "stetoskop", "koki", "spatula", "alat dan penggunanya"],
  ["tukang kayu", "gergaji", "pelukis", "kuas", "alat dan penggunanya"],
  ["petani", "cangkul", "nelayan", "jaring", "alat dan penggunanya"],
  ["pelukis", "kuas", "penjahit", "jarum", "alat dan penggunanya"],
  ["penulis", "pena", "pemahat", "pahat", "alat dan penggunanya"],
  // hewan dan suaranya
  ["ayam", "berkokok", "kucing", "mengeong", "hewan dan suaranya"],
  ["ular", "desis", "katak", "berkroak", "hewan dan suaranya"],
  ["anjing", "menyalak", "singa", "mengaum", "hewan dan suaranya"],
  ["burung", "berkicau", "kuda", "meringkik", "hewan dan suaranya"],
  ["serigala", "melolong", "singa", "mengaum", "hewan dan suaranya"],
  // negara dan ibu kotanya
  ["Indonesia", "Jakarta", "Jepang", "Tokyo", "negara dan ibu kotanya"],
  ["Mesir", "Kairo", "Inggris", "London", "negara dan ibu kotanya"],
  ["Perancis", "Paris", "Spanyol", "Madrid", "negara dan ibu kotanya"],
  ["Italia", "Roma", "Jerman", "Berlin", "negara dan ibu kotanya"],
  ["India", "New Delhi", "Turki", "Ankara", "negara dan ibu kotanya"],
  ["Kanada", "Ottawa", "Australia", "Canberra", "negara dan ibu kotanya"],
  // tempat dan kegiatannya
  ["rumah sakit", "berobat", "pasar", "berbelanja", "tempat dan kegiatannya"],
  ["pasar", "berbelanja", "masjid", "beribadah", "tempat dan kegiatannya"],
  ["masjid", "beribadah", "stadion", "berolahraga", "tempat dan kegiatannya"],
  ["perpustakaan", "membaca", "laboratorium", "bereksperimen", "tempat dan kegiatannya"],
  ["dapur", "memasak", "kelas", "belajar", "tempat dan kegiatannya"],
  // besaran dan satuannya
  ["panjang", "meter", "berat", "kilogram", "besaran dan satuannya"],
  ["suhu", "derajat", "waktu", "detik", "besaran dan satuannya"],
  ["volume", "liter", "daya", "watt", "besaran dan satuannya"],
  // pejabat dan wilayah kerjanya
  ["gubernur", "provinsi", "bupati", "kabupaten", "pejabat dan wilayah kerjanya"],
  ["bupati", "kabupaten", "wali kota", "kota", "pejabat dan wilayah kerjanya"],
  ["wali kota", "kota", "presiden", "negara", "pejabat dan wilayah kerjanya"],
  // pelaku dan karyanya
  ["penyair", "puisi", "novelis", "novel", "pelaku dan karyanya"],
  ["novelis", "novel", "pelukis", "lukisan", "pelaku dan karyanya"],
  // hewan dan golongannya
  ["katak", "amfibi", "paus", "mamalia", "hewan dan golongannya"],
  ["paus", "mamalia", "belalang", "serangga", "hewan dan golongannya"],
  ["elang", "burung", "hiu", "ikan", "hewan dan golongannya"],
  // anggota tubuh dan fungsinya
  ["mata", "melihat", "telinga", "mendengar", "anggota tubuh dan fungsinya"],
  ["hidung", "mencium", "lidah", "mengecap", "anggota tubuh dan fungsinya"],
  ["tangan", "memegang", "kaki", "berjalan", "anggota tubuh dan fungsinya"],
  // pakaian dan bagian tubuh
  ["topi", "kepala", "sarung tangan", "tangan", "pakaian dan bagian tubuh"],
  ["sepatu", "kaki", "kacamata", "mata", "pakaian dan bagian tubuh"],
  // kendaraan dan jalurnya
  ["kereta", "rel", "mobil", "jalan", "kendaraan dan jalurnya"],
  ["pesawat", "udara", "kapal", "laut", "kendaraan dan jalurnya"],
  // hewan dan anaknya
  ["sapi", "pedet", "kucing", "anak kucing", "hewan dan anaknya"],
  // warna dan maknanya
  ["merah", "berani", "putih", "suci", "warna dan maknanya"],
  // mata uang
  ["Jepang", "yen", "Inggris", "poundsterling", "negara dan mata uangnya"],
];

// ---------- pembuatan soal ----------

function buildPartnerMap(pairs: Pair[][]): Map<string, Set<string>> {
  const m = new Map<string, Set<string>>();
  const link = (a: string, b: string) => {
    if (!m.has(a)) m.set(a, new Set());
    m.get(a)!.add(b);
  };
  for (const list of pairs) for (const { w, p } of list) { link(w, p); link(p, w); }
  return m;
}

const PARTNER = buildPartnerMap([SINONIM, ANTONIM]);
const KATA_POOL: string[] = [
  ...SINONIM.map((x) => x.w),
  ...ANTONIM.map((x) => x.w),
];

/** Pilih 3 pengecoh aman (tidak pernah pasangan makna dari target/jawaban). */
function distractors(rnd: Rnd, target: string, answer: string, extraBanned: string[]): string[] {
  const banned = new Set<string>([target, answer, ...extraBanned]);
  const banRelated = (x: string) => {
    banned.add(x);
    PARTNER.get(x)?.forEach((v) => banned.add(v));
  };
  banRelated(target);
  banRelated(answer);
  const cands = rngShuffle(rnd, KATA_POOL.filter((k) => !banned.has(k)));
  const out: string[] = [];
  const seen = new Set<string>();
  for (const c of cands) {
    const key = c.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(c);
    if (out.length === 3) break;
  }
  return out;
}

function questionWord(
  id: number,
  jenis: "SINONIM" | "ANTONIM",
  pair: Pair,
  rnd: Rnd
): Question {
  const opts = rngShuffle(rnd, [pair.p, ...distractors(rnd, pair.w, pair.p, [])]);
  const isSin = jenis === "SINONIM";
  return {
    id,
    kelompok: "TIU",
    sub: "Verbal",
    bab: "tiu-sinonim-antonim",
    text: `${jenis} — Kata yang maknanya ${isSin ? "paling dekat" : "paling berlawanan"} dengan kata ${pair.w.toUpperCase()} adalah ...`,
    options: opts.map((t) => ({ text: t })),
    answer: opts.indexOf(pair.p),
    explanation: isSin
      ? `Kata "${pair.w}" bermakna sama dengan "${pair.p}". Pilihan lain tidak memiliki kesamaan makna dengan kata tersebut.`
      : `Kata "${pair.w}" berlawanan makna dengan "${pair.p}". Perhatikan pilihan yang justru merupakan sinonim atau tidak berhubungan.`,
    dedupeKey: `${jenis}:${pair.w.toLowerCase()}`,
  };
}

function questionAnalogi(id: number, a: Ana, rnd: Rnd): Question {
  const pool = ANALOGI.filter((x) => x[4] !== a[4] && x[3] !== a[3]);
  const decoys: string[] = [];
  const seen = new Set<string>([a[3].toLowerCase(), a[0].toLowerCase(), a[1].toLowerCase(), a[2].toLowerCase()]);
  for (const x of rngShuffle(rnd, pool)) {
    const d = x[3];
    if (seen.has(d.toLowerCase())) continue;
    seen.add(d.toLowerCase());
    decoys.push(d);
    if (decoys.length === 3) break;
  }
  const opts = rngShuffle(rnd, [a[3], ...decoys]);
  return {
    id,
    kelompok: "TIU",
    sub: "Verbal",
    bab: "tiu-analogi-kata",
    text: `ANALOGI — ${a[0].toUpperCase()} : ${a[1].toUpperCase()} = ${a[2].toUpperCase()} : ...`,
    options: opts.map((t) => ({ text: t })),
    answer: opts.indexOf(a[3]),
    explanation: `Hubungan ${a[0]} dan ${a[1]} adalah ${a[4]}. Hubungan yang sama berlaku antara ${a[2]} dan ${a[3]}.`,
    dedupeKey: `ANA:${a[0].toLowerCase()}:${a[2].toLowerCase()}`,
  };
}

export function buildVerbal(): Question[] {
  const out: Question[] = [];
  SINONIM.forEach((p, i) => out.push(questionWord(1000 + i, "SINONIM", p, mulberry32(11 + i * 7))));
  ANTONIM.forEach((p, i) => out.push(questionWord(2000 + i, "ANTONIM", p, mulberry32(23 + i * 13))));
  ANALOGI.forEach((a, i) => out.push(questionAnalogi(3000 + i, a, mulberry32(37 + i * 29))));
  return out;
}
