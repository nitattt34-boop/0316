let myInput;
let fontSizeSlider;
let jumpButton;
let isJumping = false;
let urlSelect;
let effectRadio;

function setup() {
  createCanvas(windowWidth, windowHeight);
  
  // 1. 建立文字輸入方框
  myInput = createInput('淡江教科 p5.js'); 
  myInput.position(20, 20);
  myInput.size(200, 50);
  myInput.style('font-size', '30px');

  // 2. 建立文字大小滑桿 (範圍 15~80，預設 30)
  fontSizeSlider = createSlider(15, 80, 30);
  fontSizeSlider.position(240, 35);

  // 3. 建立跳動按鈕
  jumpButton = createButton('跳動');
  jumpButton.position(390, 35);
  jumpButton.mousePressed(toggleJiggle);

  // 4. 建立下拉式選單 (切換 iframe 網址)
  urlSelect = createSelect();
  urlSelect.position(450, 35);
  urlSelect.option('淡江大學', 'https://www.tku.edu.tw');
  urlSelect.option('p5.js 官方', 'https://p5js.org/');
  urlSelect.option('Canon 維基百科', 'https://zh.wikipedia.org/zh-tw/佳能');
  urlSelect.changed(changeWebsite);

  // 5. 建立單選鈕 (一般性、旋轉、大小)
  effectRadio = createRadio();
  effectRadio.position(560, 35);
  effectRadio.option('一般性');
  effectRadio.option('旋轉');
  effectRadio.option('大小');
  effectRadio.selected('一般性'); // 預設選項
}

function draw() {
  background(240);

  let content = myInput.value();
  if (content.length === 0) return; // 如果沒有文字則不執行繪製

  let currentSize = fontSizeSlider.value();
  textSize(currentSize);
  textAlign(LEFT, CENTER); // 確保以左邊為基準進行旋轉或縮放
  fill(50);

  // 計算文字寬度，加上間距做為 X 軸的跨距
  let spacingX = textWidth(content) + 40; 
  let spacingY = 50; // 排與排之間間隔為 50px
  let effect = effectRadio.value();

  let rowCount = 0;
  
  // 從座標 y = 100 開始產生文字
  for (let y = 100; y < height + spacingY; y += spacingY) {
    let colCount = 0;
    for (let x = 0; x < width + spacingX; x += spacingX) {
      push(); // 儲存當前畫布狀態
      
      let xPos = x;
      let yPos = y;
      
      // 計算時間差相位，讓同一排、每一列的動態都不一樣
      let phase = colCount * 0.5 + rowCount * 0.3; 

      // 跳動邏輯：利用 sin 函數產生上下浮動
      if (isJumping) {
        let jumpOffset = sin(frameCount * 0.1 + phase) * 20;
        yPos += jumpOffset;
      }

      // 將畫布原點移動到文字該在的位置
      translate(xPos, yPos);

      // 單選鈕特效邏輯
      if (effect === '旋轉') {
        // -90度到90度之間來回 (HALF_PI 是 90 度)
        let angle = sin(frameCount * 0.05 + phase) * HALF_PI;
        rotate(angle);
      } else if (effect === '大小') {
        // 變大 30% 然後恢復 (scaleAmt 介於 1.0 到 1.3 之間)
        let scaleAmt = 1 + ((sin(frameCount * 0.1 + phase) + 1) / 2) * 0.3;
        scale(scaleAmt);
      }

      // 由於已經 translate 定位，這邊座標直接給 0, 0
      text(content, 0, 0);
      
      pop(); // 恢復畫布狀態，避免影響下一個文字
      colCount++;
    }
    rowCount++;
  }
}

// 按鈕觸發函式：切換跳動狀態
function toggleJiggle() {
  isJumping = !isJumping;
}

// 下拉選單觸發函式：更改 iframe 的網址
function changeWebsite() {
  let selectedUrl = urlSelect.value();
  // 透過 p5 的 select() 抓取 HTML 中的 ID 來更改 src 屬性
  select('#myIframe').attribute('src', selectedUrl);
}

// 視窗縮放時維持滿版
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}