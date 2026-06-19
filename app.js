/* ==========================================================================
   APP LOGIC - GÓC NHỎ BÌNH YÊN
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // --- State Variables ---
    let isPlaying = false;
    let currentTrackIdx = 0;
    
    // Audio mixer states (0 to 1)
    const audioState = {
        lofi: 0.4,
        rain: 0.0,
        fire: 0.0,
        wind: 0.0
    };

    // Lofi track list (stable direct links)
    const lofiPlaylist = [
        { name: "Lofi Chill Beats #1 (Nhịp Điệu Đêm Đông)", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" },
        { name: "Lofi Ambient #2 (Không Gian Yên Bình)", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3" },
        { name: "Lofi Cozy Piano #3 (Đêm Sao Tĩnh Lặng)", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3" }
    ];

    // Chibi Quotes
    const chibiQuotes = [
        "Hôm nay cậu đã vất vả nhiều rồi. Hãy gác lại mọi chuyện và nghỉ ngơi nhé! ❤️",
        "Cậu đang làm rất tốt mà. Đừng tự trách mình vì những chuyện ngoài tầm kiểm soát nha! ✨",
        "Một tách trà ấm, một bản nhạc êm. Tối nay hãy tự nuông chiều bản thân một chút nhé! 🍵",
        "Mọi chuyện rồi sẽ ổn thôi. Giống như sau cơn mưa ngoài cửa sổ, bầu trời sẽ lại lấp lánh sao! 🌟",
        "Hãy hít thở thật sâu... Góc nhỏ này luôn an toàn và chào đón cậu quay về. 🌸",
        "Đừng quên rằng cậu xứng đáng được hạnh phúc và yêu thương vô điều kiện nhé! 💕",
        "Nếu mệt quá, hãy nhắm mắt lại và ngủ một giấc thật ngon. Ngày mai sẽ là một khởi đầu dịu lành. 💤",
        "Tớ sẽ luôn ngồi đây uống trà và lắng nghe cậu kể chuyện. Đừng lo lắng nhé! 🐾"
    ];

    // Affirmation paper quotes
    const jarQuotes = [
        "Cậu không cần phải hoàn hảo. Chỉ cần là chính cậu thôi, điều đó đã là một món quà tuyệt vời rồi.",
        "Hãy tha thứ cho những lỗi lầm của bản thân ngày hôm nay. Nhắm mắt lại và để đầu óc trống rỗng nào.",
        "Một ngày tồi tệ không có nghĩa là một cuộc đời tồi tệ. Những mệt mỏi này sẽ qua đi khi bình minh tới.",
        "Bất kể giông bão ngoài kia có lớn thế nào, góc nhỏ này vẫn luôn che chở và sưởi ấm cho cậu.",
        "Hãy tự hào về bản thân vì cậu đã kiên cường bước qua ngày hôm nay! Cậu rất dũng cảm đấy.",
        "Hít vào bình yên, thở ra muộn phiền. Hãy tin rằng mọi việc xảy ra đều có lý do tốt đẹp của nó.",
        "Cậu đang được trân trọng và yêu thương nhiều hơn những gì cậu tự nghĩ đấy. Cậu là duy nhất!",
        "Ngày mai là một trang giấy mới tinh khôi, hôm nay hãy khép sách lại và ngủ ngoan nhé. Chúc cậu ngủ ngon!"
    ];

    // Weather States: 'stars', 'rain', 'snow'
    let weatherState = 'stars'; 

    // --- DOM Elements ---
    const roomDimmer = document.getElementById('room-dimmer');
    const weatherCanvas = document.getElementById('weather-canvas');
    const weatherCtx = weatherCanvas.getContext('2d');

    // Interactive Room elements
    const windowTrigger = document.getElementById('window-trigger');
    const weatherStatusText = document.getElementById('weather-status-text');
    const windowGlow = document.getElementById('window-glow');
    const lampTrigger = document.getElementById('lamp-trigger');
    const teaTrigger = document.getElementById('tea-trigger');
    const steamContainer = document.getElementById('steam-container');
    const chibiContainer = document.getElementById('chibi-character-container');
    const dialogueBubble = document.getElementById('dialogue-bubble');
    const dialogueText = document.getElementById('dialogue-text');
    const emoteContainer = document.getElementById('emote-container');

    // Dashboard Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    // Audio Elements
    const audioLofi = document.getElementById('audio-lofi');
    const audioRain = document.getElementById('audio-rain');
    const audioFire = document.getElementById('audio-fire');
    const audioWind = document.getElementById('audio-wind');

    // Player Elements
    const playPauseBtn = document.getElementById('play-pause');
    const prevTrackBtn = document.getElementById('prev-track');
    const nextTrackBtn = document.getElementById('next-track');
    const trackNameDisp = document.getElementById('track-name');
    const lofiIcon = document.querySelector('.spinner-status');

    // Sliders
    const volumeLofiSlider = document.getElementById('volume-lofi');
    const volumeRainSlider = document.getElementById('volume-rain');
    const volumeFireSlider = document.getElementById('volume-fire');
    const volumeWindSlider = document.getElementById('volume-wind');

    // Worry Burner Elements
    const worryTextarea = document.getElementById('worry-text');
    const worryCharCount = document.getElementById('worry-char-count');
    const burnBtn = document.getElementById('burn-btn');
    const burnCanvas = document.getElementById('burn-canvas');
    const burnCtx = burnCanvas.getContext('2d');

    // Breathing Elements
    const breathingCircle = document.getElementById('breathing-circle');
    const breathingTextGuide = document.getElementById('breathing-text-guide');
    const breathingTimer = document.getElementById('breathing-timer');
    const breathingToggleBtn = document.getElementById('breathing-toggle-btn');
    let breathingInterval = null;
    let breathingState = 0; // 0: inhale, 1: hold, 2: exhale

    // Affirmation Elements
    const jarTrigger = document.getElementById('jar-trigger');
    const affirmationCard = document.getElementById('affirmation-card');
    const affirmationQuoteText = document.getElementById('affirmation-quote');
    const cardCloseBtn = document.getElementById('card-close-btn');

    // --- Initialize Canvas Sizes ---
    function resizeCanvases() {
        weatherCanvas.width = window.innerWidth;
        weatherCanvas.height = window.innerHeight;
        burnCanvas.width = burnCanvas.parentElement.clientWidth;
        burnCanvas.height = burnCanvas.parentElement.clientHeight;
    }
    resizeCanvases();
    window.addEventListener('resize', resizeCanvases);

    // --- Tab Switching ---
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            const tabId = btn.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');

            if (tabId === 'worries-tab') {
                // Resize burn canvas on open
                burnCanvas.width = burnCanvas.parentElement.clientWidth;
                burnCanvas.height = burnCanvas.parentElement.clientHeight;
            }
        });
    });

    // --- Audio Player Logic ---
    function loadTrack(index) {
        audioLofi.src = lofiPlaylist[index].url;
        trackNameDisp.textContent = lofiPlaylist[index].name;
    }
    loadTrack(currentTrackIdx);

    function togglePlay() {
        if (isPlaying) {
            audioLofi.pause();
            audioRain.pause();
            audioFire.pause();
            audioWind.pause();
            playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
            lofiIcon.classList.remove('fa-spin');
            isPlaying = false;
        } else {
            // Start playing main track
            audioLofi.volume = audioState.lofi;
            audioLofi.play().then(() => {
                // Start background loops if volumes are set
                playLoopSound(audioRain, audioState.rain);
                playLoopSound(audioFire, audioState.fire);
                playLoopSound(audioWind, audioState.wind);
                
                playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
                lofiIcon.classList.add('fa-spin');
                isPlaying = true;
            }).catch(err => {
                console.log("Audio play blocked by browser:", err);
                alert("Hãy nhấp lên trang web một lần để cho phép phát nhạc nhé!");
            });
        }
    }

    function playLoopSound(audioEl, volume) {
        if (volume > 0) {
            audioEl.volume = volume;
            audioEl.play().catch(e => console.log("Ambient audio blocked: ", e));
        } else {
            audioEl.pause();
        }
    }

    playPauseBtn.addEventListener('click', togglePlay);

    nextTrackBtn.addEventListener('click', () => {
        currentTrackIdx = (currentTrackIdx + 1) % lofiPlaylist.length;
        loadTrack(currentTrackIdx);
        if (isPlaying) {
            audioLofi.play();
        }
    });

    prevTrackBtn.addEventListener('click', () => {
        currentTrackIdx = (currentTrackIdx - 1 + lofiPlaylist.length) % lofiPlaylist.length;
        loadTrack(currentTrackIdx);
        if (isPlaying) {
            audioLofi.play();
        }
    });

    // Sliders input
    volumeLofiSlider.addEventListener('input', (e) => {
        audioState.lofi = parseFloat(e.target.value);
        audioLofi.volume = audioState.lofi;
    });

    volumeRainSlider.addEventListener('input', (e) => {
        audioState.rain = parseFloat(e.target.value);
        if (isPlaying) playLoopSound(audioRain, audioState.rain);
    });

    volumeFireSlider.addEventListener('input', (e) => {
        audioState.fire = parseFloat(e.target.value);
        if (isPlaying) playLoopSound(audioFire, audioState.fire);
    });

    volumeWindSlider.addEventListener('input', (e) => {
        audioState.wind = parseFloat(e.target.value);
        if (isPlaying) playLoopSound(audioWind, audioState.wind);
    });

    // --- Weather Particles (Rain / Snow / Stars Canvas) ---
    const particles = [];

    class RainDrop {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * weatherCanvas.width;
            this.y = Math.random() * -100;
            this.vy = 8 + Math.random() * 8;
            this.vx = -1 - Math.random() * 2;
            this.len = 10 + Math.random() * 15;
            this.opacity = 0.1 + Math.random() * 0.4;
        }
        update() {
            this.y += this.vy;
            this.x += this.vx;
            if (this.y > weatherCanvas.height || this.x < 0) {
                this.reset();
            }
        }
        draw() {
            weatherCtx.strokeStyle = `rgba(174, 219, 255, ${this.opacity})`;
            weatherCtx.lineWidth = 1;
            weatherCtx.beginPath();
            weatherCtx.moveTo(this.x, this.y);
            weatherCtx.lineTo(this.x + this.vx, this.y + this.len);
            weatherCtx.stroke();
        }
    }

    class SnowFlake {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * weatherCanvas.width;
            this.y = Math.random() * -50;
            this.r = 1 + Math.random() * 3;
            this.vy = 1 + Math.random() * 2;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.opacity = 0.2 + Math.random() * 0.6;
            this.swingSpeed = 0.01 + Math.random() * 0.02;
            this.swingOffset = Math.random() * Math.PI * 2;
        }
        update() {
            this.y += this.vy;
            this.x += this.vx + Math.sin(this.swingOffset) * 0.3;
            this.swingOffset += this.swingSpeed;
            if (this.y > weatherCanvas.height || this.x > weatherCanvas.width || this.x < 0) {
                this.reset();
            }
        }
        draw() {
            weatherCtx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
            weatherCtx.beginPath();
            weatherCtx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            weatherCtx.fill();
        }
    }

    class StarParticle {
        constructor() {
            this.x = Math.random() * weatherCanvas.width;
            this.y = Math.random() * weatherCanvas.height * 0.6; // Keep stars in sky/upper half
            this.r = 0.5 + Math.random() * 1.5;
            this.opacity = 0.2 + Math.random() * 0.8;
            this.changeSpeed = 0.005 + Math.random() * 0.01;
            this.direction = Math.random() > 0.5 ? 1 : -1;
        }
        update() {
            this.opacity += this.changeSpeed * this.direction;
            if (this.opacity > 1 || this.opacity < 0.1) {
                this.direction *= -1;
            }
        }
        draw() {
            weatherCtx.fillStyle = `rgba(255, 255, 220, ${this.opacity})`;
            weatherCtx.shadowBlur = this.r * 3;
            weatherCtx.shadowColor = "rgba(255, 255, 200, 0.5)";
            weatherCtx.beginPath();
            weatherCtx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
            weatherCtx.fill();
            weatherCtx.shadowBlur = 0; // Reset
        }
    }

    function initWeatherParticles(type) {
        particles.length = 0;
        let count = 0;
        if (type === 'rain') count = 120;
        else if (type === 'snow') count = 80;
        else if (type === 'stars') count = 50;

        for (let i = 0; i < count; i++) {
            if (type === 'rain') particles.push(new RainDrop());
            else if (type === 'snow') particles.push(new SnowFlake());
            else if (type === 'stars') particles.push(new StarParticle());
        }
    }
    initWeatherParticles(weatherState);

    function animateWeather() {
        weatherCtx.clearRect(0, 0, weatherCanvas.width, weatherCanvas.height);
        
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        
        requestAnimationFrame(animateWeather);
    }
    animateWeather();

    // Toggle Weather on Click Window
    windowTrigger.addEventListener('click', () => {
        if (weatherState === 'stars') {
            weatherState = 'rain';
            weatherStatusText.textContent = "Mưa rơi";
            windowGlow.style.boxShadow = "inset 0 0 25px rgba(50, 150, 255, 0.25)";
            // Auto slide rain volume if playing
            volumeRainSlider.value = 0.5;
            audioState.rain = 0.5;
            if (isPlaying) playLoopSound(audioRain, 0.5);
        } else if (weatherState === 'rain') {
            weatherState = 'snow';
            weatherStatusText.textContent = "Tuyết rơi";
            windowGlow.style.boxShadow = "inset 0 0 25px rgba(255, 255, 255, 0.3)";
            // Pause rain sound, turn on wind instead
            audioRain.pause();
            volumeRainSlider.value = 0;
            audioState.rain = 0;

            volumeWindSlider.value = 0.4;
            audioState.wind = 0.4;
            if (isPlaying) playLoopSound(audioWind, 0.4);
        } else {
            weatherState = 'stars';
            weatherStatusText.textContent = "Đêm sao";
            windowGlow.style.boxShadow = "inset 0 0 15px rgba(255, 255, 255, 0.1)";
            // Pause wind
            audioWind.pause();
            volumeWindSlider.value = 0;
            audioState.wind = 0;
        }
        initWeatherParticles(weatherState);
    });

    // --- Night Lamp Dimmer Toggling ---
    lampTrigger.addEventListener('click', () => {
        document.body.classList.toggle('lamp-off');
        const isDim = document.body.classList.contains('lamp-off');
        lampTrigger.querySelector('.lamp-switch').style.backgroundColor = isDim ? '#888' : 'var(--color-accent)';
    });

    // --- Cup of Tea Hot Steam ---
    teaTrigger.addEventListener('click', () => {
        // Play click sound or just steam animation
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                const steam = document.createElement('div');
                steam.classList.add('steam-bubble');
                steam.style.left = `${Math.random() * 100}%`;
                steam.style.animationDelay = `${Math.random() * 0.3}s`;
                steamContainer.appendChild(steam);

                // Auto remove steam element after animation completes
                setTimeout(() => {
                    steam.remove();
                }, 2000);
            }, i * 350);
        }
    });

    // --- Chibi Interactive Emotes & Speech Bubble ---
    let dialogueTimeout = null;

    chibiContainer.addEventListener('click', () => {
        // Toggle dialogue box
        clearTimeout(dialogueTimeout);
        const randomQuote = chibiQuotes[Math.floor(Math.random() * chibiQuotes.length)];
        dialogueText.textContent = randomQuote;
        dialogueBubble.classList.add('show');

        // Spawning cute emotes
        const icons = ['❤️', '✨', '💤', '🌸', '🍵', '🌟'];
        const numParticles = 4 + Math.floor(Math.random() * 3);

        for (let i = 0; i < numParticles; i++) {
            const p = document.createElement('div');
            p.classList.add('emote-particle');
            p.textContent = icons[Math.floor(Math.random() * icons.length)];
            
            // Random styling for motion direction
            const dx = (Math.random() - 0.5) * 60;
            const dy = -60 - Math.random() * 80;
            p.style.setProperty('--dx', `${dx}px`);
            p.style.setProperty('--dy', `${dy}px`);
            p.style.left = `${40 + Math.random() * 60}%`;
            p.style.top = `20%`;
            
            emoteContainer.appendChild(p);

            // Cleanup emote
            setTimeout(() => {
                p.remove();
            }, 1500);
        }

        // Auto close dialogue bubble after 6s
        dialogueTimeout = setTimeout(() => {
            dialogueBubble.classList.remove('show');
        }, 6000);
    });

    // --- Worry Burner (Particle physics loop) ---
    const worrySparks = [];

    class WorrySpark {
        constructor(x, y, char) {
            this.x = x;
            this.y = y;
            this.char = char;
            this.vx = (Math.random() - 0.5) * 1.5;
            this.vy = -1 - Math.random() * 2.5;
            this.size = 12 + Math.random() * 8;
            this.opacity = 1;
            this.hue = 15 + Math.random() * 30; // Red-orange flames
            this.life = 0;
            this.maxLife = 60 + Math.random() * 40;
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.vy -= 0.02; // Accelerate up
            this.life++;
            this.opacity = 1 - (this.life / this.maxLife);
        }
        draw() {
            // Draw character dissolving or bright fire sparks
            burnCtx.save();
            burnCtx.fillStyle = `hsla(${this.hue}, 100%, 65%, ${this.opacity})`;
            burnCtx.font = `bold ${this.size}px 'Quicksand'`;
            burnCtx.shadowBlur = 10;
            burnCtx.shadowColor = `hsl(${this.hue}, 100%, 50%)`;
            
            // Sometimes draw the letter, sometimes draw spark dot
            if (Math.random() > 0.4 && this.char !== ' ') {
                burnCtx.fillText(this.char, this.x, this.y);
            } else {
                burnCtx.beginPath();
                burnCtx.arc(this.x, this.y, this.size / 4, 0, Math.PI * 2);
                burnCtx.fill();
            }
            burnCtx.restore();
        }
    }

    worryTextarea.addEventListener('input', (e) => {
        worryCharCount.textContent = e.target.value.length;
    });

    let burnAnimId = null;
    function runBurnAnimation() {
        burnCtx.clearRect(0, 0, burnCanvas.width, burnCanvas.height);
        
        for (let i = worrySparks.length - 1; i >= 0; i--) {
            const s = worrySparks[i];
            s.update();
            s.draw();
            if (s.life >= s.maxLife) {
                worrySparks.splice(i, 1);
            }
        }
        
        if (worrySparks.length > 0) {
            burnAnimId = requestAnimationFrame(runBurnAnimation);
        } else {
            burnCtx.clearRect(0, 0, burnCanvas.width, burnCanvas.height);
            cancelAnimationFrame(burnAnimId);
            burnAnimId = null;
        }
    }

    burnBtn.addEventListener('click', () => {
        const text = worryTextarea.value.trim();
        if (!text) return;

        // Split text into lines or characters to explode
        worrySparks.length = 0; // Clear previous
        const chars = text.split('');
        const startX = burnCanvas.width / 2 - (chars.length * 4);
        const startY = burnCanvas.height - 30;

        chars.forEach((c, index) => {
            // Space out spawning locations
            const x = Math.max(10, Math.min(burnCanvas.width - 20, startX + (index * 8) + (Math.random() - 0.5) * 15));
            const y = startY + (Math.random() - 0.5) * 15;
            worrySparks.push(new WorrySpark(x, y, c));
        });

        // Clear textarea & reset counter
        worryTextarea.value = '';
        worryCharCount.textContent = 0;

        // Start burning loop
        if (!burnAnimId) {
            runBurnAnimation();
        }
    });

    // --- Breathing Exercise Guide (4-4-4 Technique) ---
    function setBreathingState(state) {
        breathingCircle.classList.remove('inhale', 'hold', 'exhale');
        breathingState = state;

        if (state === 0) {
            // Inhale
            breathingCircle.classList.add('inhale');
            breathingTextGuide.textContent = "Hít vào...";
        } else if (state === 1) {
            // Hold
            breathingCircle.classList.add('hold');
            breathingTextGuide.textContent = "Giữ hơi thở...";
        } else {
            // Exhale
            breathingCircle.classList.add('exhale');
            breathingTextGuide.textContent = "Thở ra chậm rãi...";
        }
    }

    function startBreathingGuide() {
        let count = 0;
        setBreathingState(0);
        breathingTimer.textContent = `Hít vào: 4 giây`;

        breathingInterval = setInterval(() => {
            count = (count + 1) % 12; // 12-second cycle: 4s inhale, 4s hold, 4s exhale
            
            if (count === 0) {
                setBreathingState(0); // Inhale
            } else if (count === 4) {
                setBreathingState(1); // Hold
            } else if (count === 8) {
                setBreathingState(2); // Exhale
            }

            // Update countdown timer text
            let phaseSec = 4 - (count % 4);
            let stateName = "";
            if (count < 4) stateName = "Hít vào";
            else if (count < 8) stateName = "Giữ hơi";
            else stateName = "Thở ra";
            
            breathingTimer.textContent = `${stateName}: ${phaseSec} giây`;
        }, 1000);

        breathingToggleBtn.innerHTML = '<i class="fa-solid fa-pause"></i> Tạm dừng bài tập';
        breathingToggleBtn.style.background = 'linear-gradient(135deg, var(--color-teal), var(--color-primary))';
    }

    function stopBreathingGuide() {
        clearInterval(breathingInterval);
        breathingInterval = null;
        breathingCircle.classList.remove('inhale', 'hold', 'exhale');
        breathingTextGuide.textContent = "Sẵn sàng";
        breathingTimer.textContent = "Tạm dừng";
        breathingToggleBtn.innerHTML = '<i class="fa-solid fa-play"></i> Bắt đầu bài tập thở';
        breathingToggleBtn.style.background = 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))';
    }

    breathingToggleBtn.addEventListener('click', () => {
        if (breathingInterval) {
            stopBreathingGuide();
        } else {
            startBreathingGuide();
        }
    });

    // --- Affirmation Paper Jar ---
    jarTrigger.addEventListener('click', () => {
        // Shake animation already triggers on hover, but we shake harder on click
        const jarIcon = jarTrigger.querySelector('.jar-icon');
        jarIcon.classList.add('fa-bounce');
        
        setTimeout(() => {
            jarIcon.classList.remove('fa-bounce');
            
            // Open modal and set message
            const randomAff = jarQuotes[Math.floor(Math.random() * jarQuotes.length)];
            affirmationQuoteText.textContent = `"${randomAff}"`;
            affirmationCard.style.display = 'flex';
        }, 600);
    });

    cardCloseBtn.addEventListener('click', () => {
        affirmationCard.style.display = 'none';
    });

});
