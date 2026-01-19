// Data pengguna
const users = {
    "bissmillah haikal sukses aamiin": {
        password: "terimakasih bunda hehe",
        name: "Bunda Intan Aisa",
        message: `Assalamu’alaikum warahmatullahi wabarakatuh, Bunda.

Di balik layar yang Bunda lihat saat ini, saya menuliskan sendiri setiap baris, baik rangkaian kode maupun pesan yang kini Bunda baca. Tulisan sederhana ini saya persembahkan dengan penuh hormat dan ketulusan.

Perkenalkan, Bunda.
Nama saya Haikal.

Melalui tulisan ini, izinkan saya menyampaikan doa dan ucapan terbaik saya:
Barakallah fii umrik, Bunda. Selamat memasuki usia ke-57 tahun.

Semoga Allah SWT senantiasa melimpahkan kesehatan, keselamatan, dan keberkahan dalam setiap langkah Bunda. Semoga segala doa, harapan, serta hajat Bunda dimudahkan jalannya, dilapangkan hatinya, dan dikabulkan pada waktu terbaik menurut-Nya. Semoga Bunda selalu berada dalam lindungan dan kasih sayang Allah SWT.

With all my respect and love,
M. Haikal Tabrani
20 Januari 2025
        `
    },
    "haikalgantenk123": {
        password: "makasi bibub",
        name: "My Pretiest Bibub Intan",
        message: `Izin alay yaa..
        Tulisan ini berasal dari goresan tangan orang yang sangat dan akan selalu sangat sayang kamu.
        
        Hallo, By..? Tua? Hahahaha. Mulai sekarang kamu gabisa ngeledekin aku lagi yaa. Digit kita dah setara sekarang.

        Anyway, Barakallah fii umrik, My pretiest bibub. 

        Doa dan harapanku selalu menyertai setiap detik langkahmu. Semoga di digit usia yang baru ini kamu bisa menjadi pribadi yang selalu lebih baik. Semoga panjang umur, selalu diberikan kesehatan dan perlindungan, diperlancar segaka langkahnya, dipermudah segala hajadnyaa. Semoga bisa menjadi pribadi yang jauh lebih berguna bagi diri sendiri, keluarga, orang terdekat, agama, bangsa, negara, dan tentu aja.... Nexus wkwk.

        Makasih yaa udah jadi salah satu orang keren yang muncul di hidup aku. Seneng bisa mengenal kamu, By. Dan tentu harapan serta doa dari aku juga, semoga kita bisa tetap dan terus bareng-bareng, jadi partner berkembang, belajar, diskusi, dll.
    
        Jujur, by, Cowo kamu ini Gabisa berkata-kata manis wkwk. intinya:
        i love you, By. 

        Sampai ketemu di Bogor yaa. Semoga sem 4 dst kita bisa sealu ngasih performa yang terbaik. Aamiin. Makasih yeahh sekre tercinta ak. 
        
        Aku sayang kamu. Jangan pernah ngerasa sendiri, aku selalu ada di samping kamu. Huaaa. Faking. Dah ah, gakuat, ngetiknya ambil nangis terhuraa.

        With all my respect and love.
        M. Haikal Tabrani
        20 Januari 2025
        `
    }
};

// ========== COUNTDOWN TIMER ==========
function updateCountdown() {
    const startDate = new Date('August 22, 2025 22:00:00').getTime();
    const now = new Date().getTime();
    
    const timeDiff = Math.abs(now - startDate);
    
    const years = Math.floor(timeDiff / (1000 * 60 * 60 * 24 * 365.25));
    const months = Math.floor((timeDiff % (1000 * 60 * 60 * 24 * 365.25)) / (1000 * 60 * 60 * 24 * 30.44));
    const days = Math.floor((timeDiff % (1000 * 60 * 60 * 24 * 30.44)) / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
    
    document.getElementById('years').textContent = years.toString().padStart(2, '0');
    document.getElementById('months').textContent = months.toString().padStart(2, '0');
    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

// ========== EFEK VISUAL ==========
function createSakura() {
    const sakura = document.createElement('div');
    sakura.className = 'sakura';
    sakura.style.cssText = `
        left: ${Math.random() * 100}vw;
        top: -20px;
        width: ${Math.random() * 12 + 8}px;
        height: ${Math.random() * 12 + 8}px;
        background-color: rgb(255, ${150 + Math.random() * 50}, ${180 + Math.random() * 50});
        animation-duration: ${Math.random() * 8 + 12}s;
        animation-delay: ${Math.random() * 3}s;
    `;
    
    document.getElementById('sakuraContainer').appendChild(sakura);
    
    setTimeout(() => sakura.remove(), 20000);
}

function createSnow() {
    const snow = document.createElement('div');
    snow.className = 'snow';
    snow.style.cssText = `
        left: ${Math.random() * 100}vw;
        top: -10px;
        width: ${Math.random() * 6 + 3}px;
        height: ${Math.random() * 6 + 3}px;
        opacity: ${Math.random() * 0.5 + 0.2};
        animation-duration: ${Math.random() * 8 + 8}s;
        animation-delay: ${Math.random() * 2}s;
    `;
    
    document.getElementById('snowContainer').appendChild(snow);
    
    setTimeout(() => snow.remove(), 16000);
}

function generateEffects() {
    // Hapus efek lama
    const sakuraContainer = document.getElementById('sakuraContainer');
    const snowContainer = document.getElementById('snowContainer');
    if (sakuraContainer) sakuraContainer.innerHTML = '';
    if (snowContainer) snowContainer.innerHTML = '';
    
    // Mulai efek baru
    if (window.sakuraInterval) clearInterval(window.sakuraInterval);
    if (window.snowInterval) clearInterval(window.snowInterval);
    
    window.sakuraInterval = setInterval(createSakura, 600);
    window.snowInterval = setInterval(createSnow, 400);
}

// ========== ANIMASI KETIK DENGAN WORD BREAKING FIX ==========
let isTyping = false;
let typingTimeout = null;

function typeText(text, element) {
    if (isTyping) {
        clearTimeout(typingTimeout);
        isTyping = false;
        element.innerHTML = '';
    }
    
    isTyping = true;
    element.innerHTML = '';
    let i = 0;
    
    function typeChar() {
        if (i < text.length && isTyping) {
            const char = text.charAt(i);
            
            if (char === '<') {
                // Handle HTML tags
                const tagEnd = text.indexOf('>', i);
                if (tagEnd !== -1) {
                    element.innerHTML += text.substring(i, tagEnd + 1);
                    i = tagEnd + 1;
                } else {
                    element.innerHTML += char;
                    i++;
                }
            } else if (char === '\n') {
                element.innerHTML += '<br>';
                i++;
            } else {
                // Tambahkan karakter dengan non-breaking space jika perlu
                element.innerHTML += char === ' ' ? ' ' : char;
                i++;
            }
            
            // Scroll ke bawah
            const messageBoard = element.parentElement;
            if (messageBoard) {
                messageBoard.scrollTop = messageBoard.scrollHeight;
            }
            
            // Kecepatan normal: 35ms per karakter
            typingTimeout = setTimeout(typeChar, 35);
        } else {
            isTyping = false;
            // Setelah selesai, apply word breaking fix
            setTimeout(applyWordBreakFix, 100);
        }
    }
    
    typeChar();
}

// Fungsi untuk memastikan word breaking benar
function applyWordBreakFix() {
    const typedMessage = document.getElementById('typedMessage');
    if (!typedMessage) return;
    
    // Force CSS untuk word breaking
    typedMessage.style.wordBreak = 'normal';
    typedMessage.style.overflowWrap = 'break-word';
    typedMessage.style.hyphens = 'none';
    
    // Untuk semua elemen di dalamnya
    const allSpans = typedMessage.querySelectorAll('span, strong, em');
    allSpans.forEach(el => {
        el.style.wordBreak = 'normal';
        el.style.overflowWrap = 'break-word';
        el.style.hyphens = 'none';
        el.style.whiteSpace = 'normal';
    });
}

// ========== MUSIK ==========
function playMusic() {
    const music = document.getElementById('backgroundMusic');
    const musicOnline = document.getElementById('backgroundMusicOnline');
    const status = document.getElementById('musicStatus');
    
    if (!music || !status) return;
    
    status.style.display = 'flex';
    
    // Coba musik lokal dulu
    music.play().then(() => {
        console.log("Musik lokal berhasil diputar");
        
        setTimeout(() => {
            status.style.opacity = '0';
            setTimeout(() => {
                status.style.display = 'none';
                status.style.opacity = '1';
            }, 300);
        }, 3000);
    }).catch(error => {
        console.log("Musik lokal gagal, mencoba online:", error);
        
        // Coba musik online
        if (musicOnline) {
            musicOnline.play().then(() => {
                console.log("Musik online berhasil diputar");
            }).catch(error2 => {
                console.log("Musik online juga gagal:", error2);
                
                status.innerHTML = '<i class="fas fa-volume-mute"></i> Klik untuk musik';
                status.style.background = 'rgba(255, 107, 107, 0.9)';
                status.style.cursor = 'pointer';
                
                status.onclick = function() {
                    music.play().catch(() => {
                        if (musicOnline) musicOnline.play().catch(() => {});
                    });
                    status.style.background = 'rgba(255, 255, 255, 0.9)';
                    status.innerHTML = '<i class="fas fa-volume-up"></i> Musik sedang diputar';
                    status.style.cursor = 'default';
                    status.onclick = null;
                };
            });
        }
    });
}

// ========== LOGIN SYSTEM ==========
function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('errorMessage');
    
    if (!username || !password) {
        if (errorMessage) {
            errorMessage.style.display = 'block';
            errorMessage.textContent = 'Username dan password harus diisi';
        }
        return false;
    }
    
    if (users[username] && users[username].password === password) {
        // Success
        if (errorMessage) errorMessage.style.display = 'none';
        
        // Switch halaman
        document.getElementById('loginPage').style.display = 'none';
        document.getElementById('birthdayPage').style.display = 'block';
        
        // Set konten
        const birthdayPerson = document.getElementById('birthdayPerson');
        if (birthdayPerson) {
            birthdayPerson.textContent = users[username].name;
        }
        
        // Stop countdown timer
        if (window.countdownInterval) {
            clearInterval(window.countdownInterval);
        }
        
        // Mulai efek visual
        generateEffects();
        
        // Mainkan musik
        setTimeout(playMusic, 500);
        
        // Mulai animasi ketik
        const typedMessage = document.getElementById('typedMessage');
        if (typedMessage) {
            setTimeout(() => {
                typeText(users[username].message, typedMessage);
            }, 800);
        }
        
        return true;
    } else {
        // Error
        if (errorMessage) {
            errorMessage.style.display = 'block';
            errorMessage.textContent = 'Username atau password salah';
        }
        
        // Clear password field
        const passwordField = document.getElementById('password');
        if (passwordField) {
            passwordField.value = '';
            passwordField.focus();
        }
        
        return false;
    }
}

// ========== LOGOUT ==========
function logout() {
    // Kembali ke login page
    document.getElementById('birthdayPage').style.display = 'none';
    document.getElementById('loginPage').style.display = 'flex';
    
    // Reset form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) loginForm.reset();
    
    const usernameField = document.getElementById('username');
    if (usernameField) usernameField.focus();
    
    // Hentikan musik
    const music = document.getElementById('backgroundMusic');
    const musicOnline = document.getElementById('backgroundMusicOnline');
    if (music) {
        music.pause();
        music.currentTime = 0;
    }
    if (musicOnline) {
        musicOnline.pause();
        musicOnline.currentTime = 0;
    }
    
    // Reset status musik
    const status = document.getElementById('musicStatus');
    if (status) {
        status.style.display = 'none';
        status.innerHTML = '<i class="fas fa-volume-up"></i> Musik sedang diputar';
        status.style.background = 'rgba(255, 255, 255, 0.9)';
        status.style.cursor = 'default';
        status.onclick = null;
    }
    
    // Hentikan efek visual
    if (window.sakuraInterval) clearInterval(window.sakuraInterval);
    if (window.snowInterval) clearInterval(window.snowInterval);
    
    // Hapus efek
    const sakuraContainer = document.getElementById('sakuraContainer');
    const snowContainer = document.getElementById('snowContainer');
    if (sakuraContainer) sakuraContainer.innerHTML = '';
    if (snowContainer) snowContainer.innerHTML = '';
    
    // Hentikan typing
    isTyping = false;
    clearTimeout(typingTimeout);
    const typedMessage = document.getElementById('typedMessage');
    if (typedMessage) typedMessage.innerHTML = '';
    
    // Mulai ulang countdown
    startCountdown();
}

// ========== INISIALISASI ==========
function startCountdown() {
    // Update countdown setiap detik
    updateCountdown();
    if (window.countdownInterval) clearInterval(window.countdownInterval);
    window.countdownInterval = setInterval(updateCountdown, 1000);
}

// Event listeners
function initializeApp() {
    // Mulai countdown timer
    startCountdown();
    
    // Mulai efek visual untuk login page
    generateEffects();
    
    // Focus ke username
    const usernameField = document.getElementById('username');
    if (usernameField) usernameField.focus();
    
    // Event listener untuk login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            login();
        });
    }
    
    // Event listener untuk logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
    
    // Event listener untuk interaksi musik
    document.addEventListener('click', function() {
        const music = document.getElementById('backgroundMusic');
        const musicOnline = document.getElementById('backgroundMusicOnline');
        
        if (music && music.paused && musicOnline && musicOnline.paused) {
            playMusic();
        }
    });
    
    // Force CSS untuk word breaking
    const style = document.createElement('style');
    style.textContent = `
        /* SOLUSI FINAL WORD BREAKING */
        #typedMessage, #typedMessage * {
            word-break: normal !important;
            overflow-wrap: break-word !important;
            word-wrap: break-word !important;
            hyphens: none !important;
            -webkit-hyphens: none !important;
            -moz-hyphens: none !important;
            -ms-hyphens: none !important;
            white-space: normal !important;
        }
        
        /* Pastikan kata dipindahkan utuh */
        .message-content {
            word-break: keep-all !important;
        }
    `;
    document.head.appendChild(style);
}

// Jalankan saat DOM siap
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}