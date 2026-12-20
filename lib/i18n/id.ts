export const idDictionary = {
    common: {
        changeLanguage: "Ganti bahasa",
    },
    tools: {
        eyebrow: "Editor Audio",
        title: "Slowed + Reverb",
        subtitle: "Unggah lagumu, lalu atur tempo, nada (pitch), gema (reverb), dan EQ sesuka hati. Semua diproses langsung di browser.",
        uploadTitle: "Tarik & lepas file audio di sini",
        uploadHint: "Mendukung MP3, WAV, AAC, OGG, dan FLAC (maks. 100 MB)",
        uploadButton: "Pilih File",
        invalidType: "Format file tidak didukung. Gunakan MP3, WAV, AAC, OGG, atau FLAC.",
        tooLarge: "Ukuran file terlalu besar (maksimal 100 MB).",
        decodeError: "Gagal membaca file audio. Silakan coba file yang lain.",
        fileInfo: "{name} — {duration}",
        controls: {
            speed: "Kecepatan (Speed)",
            speedDown: "Perlambat tempo",
            speedUp: "Percepat tempo",
            speedHint: "0.5–1.5× — mengubah tempo dan nada secara bersamaan (efek slowed)",
            preservePitch: "Pertahankan nada asli",
            pitch: "Penyesuaian Nada (Pitch)",
            reverb: "Pilihan Gema (Reverb)",
            noReverb: "Tanpa Gema",
            wet: "Intensitas Gema",
            eqTitle: "Equalizer",
            eqLow: "Bass (Low)",
            eqMid: "Vokal (Mid)",
            eqHigh: "Treble (High)",
        },
        transport: {
            play: "Putar",
            pause: "Jeda",
            download: "Unduh WAV",
            volume: "Volume",
            rendering: "Memproses audio...",
            stagePitch: "Menyesuaikan nada & tempo",
            stageFx: "Menerapkan gema & EQ",
            stageEncode: "Menyiapkan file WAV",
        },
        seo: {
            howTitle: "Cara Pakai",
            steps: [
                {
                    title: "Pilih Audio",
                    description: "Masukkan file lagu (MP3, WAV, AAC, OGG, atau FLAC) dari perangkatmu.",
                },
                {
                    title: "Racik Efek",
                    description: "Pelankan tempo untuk efek slowed, pilih nuansa gema, dan sesuaikan EQ sesuai seleramu.",
                },
                {
                    title: "Dengar & Simpan",
                    description: "Putar pratinjau secara langsung (real-time), lalu unduh hasilnya dalam format WAV.",
                },
            ],
            faqTitle: "Pertanyaan Umum (FAQ)",
            faq: [
                {
                    q: "Apa itu efek slowed + reverb?",
                    a: "Teknik remix dengan memperlambat tempo lagu dan menambahkan gema (reverb) agar terdengar lebih syahdu, luas, dan emosional — gaya musik yang populer di TikTok dan YouTube.",
                },
                {
                    q: "Bisa dipakai untuk bikin versi nightcore atau daycore?",
                    a: "Tentu bisa. Naikkan kecepatan ke kisaran ~1.3× untuk nuansa nightcore yang lebih cepat dan ceria, atau turunkan ke ~0.75× untuk kesan daycore yang lebih berat dan dalam.",
                },
                {
                    q: "Apakah file lagu saya tersimpan di server?",
                    a: "Tidak sama sekali. Seluruh proses pengolahan audio berjalan 100% secara lokal di browser perangkatmu — file lagumu tidak pernah dikirim atau disimpan ke server mana pun.",
                },
                {
                    q: "Apa saja format file yang didukung dan batas ukurannya?",
                    a: "Kami mendukung format MP3, WAV, AAC, OGG, dan FLAC dengan ukuran maksimal 100 MB per file. Hasil akhir yang diunduh akan berformat WAV berkualitas tinggi.",
                },
            ],
            privacyNote: "100% Aman & Privat: Semua proses dilakukan langsung di perangkatmu tanpa mengunggah file ke server.",
        },
    },
    cookieConsent: {
        title: "Kami menggunakan cookie",
        description: "Kami menggunakan cookie untuk preferensi Anda (bahasa) dan, dengan persetujuan Anda, untuk iklan yang dipersonalisasi.",
        learnMore: "Kebijakan Privasi",
        accept: "Setuju semua",
        decline: "Hanya yang perlu",
    },
} as const;
