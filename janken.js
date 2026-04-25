document.addEventListener('DOMContentLoaded', () => {
    const actionButtons = document.getElementById('action-buttons');
    const opponentHand = document.getElementById('opponent-hand');
    const resultText = document.getElementById('result-text');
    const fortuneArea = document.getElementById('fortune-area');
    const speechBubble = document.querySelector('#speech-bubble p');
    const fortuneRankLabel = document.getElementById('fortune-rank');
    const fortuneMessage = document.getElementById('fortune-message');
    const luckyColorText = document.getElementById('lucky-color-text');
    const characterImg = document.getElementById('character-img');

    const STORAGE_KEY = 'janken_last_played';
    const FORTUNE_DATA_KEY = 'janken_fortune_data';

    const hands = ['rock', 'scissors', 'paper'];
    const handEmojis = { rock: '✊', scissors: '✌️', paper: '✋' };

    const fortunes = {
        win: [
            { rank: '大吉', message: '今日は最高の一日になりそう！', colors: ['パステルピンク', 'ミントグリーン', 'ラベンダー'] },
            { rank: '大吉', message: '欲しかったものが手に入るかも！', colors: ['レモンイエロー', 'スカイブルー', 'ベビーピンク'] }
        ],
        draw: [
            { rank: '中吉', message: '穏やかでハッピーな一日！', colors: ['パステルイエロー', 'ライトグリーン', 'ピーチ'] },
            { rank: '小吉', message: '小さな幸せがたくさん見つかるよ！', colors: ['シェルホワイト', 'ミントブルー', 'ライラック'] }
        ],
        lose: [
            { rank: '吉', message: 'リラックスして過ごすと運気アップ！', colors: ['パステルパープル', 'ペールオレンジ', 'アイスブルー'] },
            { rank: '末吉', message: '誰かに親切にするといいことがあるかも！', colors: ['パステルブルー', 'クリーム色', 'ローズピンク'] }
        ]
    };

    // Check if played today
    const today = new Date().toLocaleDateString();
    const lastPlayed = localStorage.getItem(STORAGE_KEY);

    if (lastPlayed === today) {
        // Already played
        const savedFortune = JSON.parse(localStorage.getItem(FORTUNE_DATA_KEY));
        showAlreadyPlayed(savedFortune);
    } else {
        // Can play
        setupGame();
    }

    function setupGame() {
        // Start animation for opponent hand
        let shuffleInterval = setInterval(() => {
            const randomHand = hands[Math.floor(Math.random() * hands.length)];
            opponentHand.innerHTML = `<span class="hand-icon">${handEmojis[randomHand]}</span>`;
        }, 150);

        document.querySelectorAll('.janken-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                clearInterval(shuffleInterval);
                const playerHand = e.target.getAttribute('data-hand');
                playJanken(playerHand);
            });
        });
    }

    function showAlreadyPlayed(fortune) {
        actionButtons.classList.add('hidden');
        opponentHand.innerHTML = `<span class="hand-icon">🐾</span>`;
        opponentHand.classList.add('stopped');
        resultText.innerText = "今日はもう遊んだよ！";
        speechBubble.innerText = "また明日遊ぼうね🐶";
        
        if (fortune) {
            displayFortune(fortune);
            fortuneArea.classList.remove('hidden');
        }
    }

    function playJanken(playerHand) {
        // Hide buttons
        actionButtons.classList.add('fade-out');
        setTimeout(() => actionButtons.classList.add('hidden'), 500);

        // Generate Opponent Hand
        const oppHand = hands[Math.floor(Math.random() * hands.length)];
        opponentHand.innerHTML = `<span class="hand-icon">${handEmojis[oppHand]}</span>`;
        opponentHand.classList.add('stopped');

        // Determine result
        let result = 'lose';
        if (playerHand === oppHand) {
            result = 'draw';
            resultText.innerText = "あいこ！";
            speechBubble.innerText = "気が合うね！";
        } else if (
            (playerHand === 'rock' && oppHand === 'scissors') ||
            (playerHand === 'scissors' && oppHand === 'paper') ||
            (playerHand === 'paper' && oppHand === 'rock')
        ) {
            result = 'win';
            resultText.innerText = "あなたの勝ち🎉";
            speechBubble.innerText = "わあっ！つよい！";
            characterImg.classList.add('win-anim');
        } else {
            result = 'lose';
            resultText.innerText = "あなたの負け🐶";
            speechBubble.innerText = "えへへ、わたしの勝ち♪";
        }

        // Determine Fortune
        const possibleFortunes = fortunes[result];
        const selectedFortune = possibleFortunes[Math.floor(Math.random() * possibleFortunes.length)];
        const randomColor = selectedFortune.colors[Math.floor(Math.random() * selectedFortune.colors.length)];
        
        const fortuneObj = {
            rank: selectedFortune.rank,
            message: selectedFortune.message,
            color: randomColor
        };

        // Save state
        localStorage.setItem(STORAGE_KEY, today);
        localStorage.setItem(FORTUNE_DATA_KEY, JSON.stringify(fortuneObj));

        // Display Fortune after delay
        setTimeout(() => {
            displayFortune(fortuneObj);
            fortuneArea.classList.remove('hidden');
        }, 1000);
    }

    function displayFortune(fortune) {
        fortuneRankLabel.innerText = fortune.rank;
        fortuneMessage.innerText = fortune.message;
        luckyColorText.innerText = fortune.color;

        // Change rank color based on rank
        if (fortune.rank === '大吉') fortuneRankLabel.style.color = '#FF6B6B';
        else if (fortune.rank === '中吉' || fortune.rank === '小吉') fortuneRankLabel.style.color = '#FFA06B';
        else fortuneRankLabel.style.color = '#5C4A6B';
    }
});
