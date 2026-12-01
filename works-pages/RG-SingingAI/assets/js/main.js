const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));
}

// Each entry maps a stable selector and element index to English / Japanese copy.
const translations = [
  ['.nav > a', 0, 'RG-Project', 'RG-Project'],
  ['.nav > a', 1, 'ABOUT', '概要'],
  ['.nav > a', 2, 'PIPELINE', '開発フロー'],
  ['.nav > a', 3, 'DEVELOPMENT', '開発状況'],
  ['.nav > a', 4, 'TECHNOLOGY', '技術概要'],
  ['.nav > a', 5, 'REPOSITORY', 'リポジトリ'],
  ['.nav-github', 0, 'GitHub <span>↗</span>', 'GitHub <span>↗</span>'],
  ['.eyebrow', 0, '<span class="status-dot"></span> INDEPENDENT RESEARCH PROJECT', '<span class="status-dot"></span> 個人研究プロジェクト'],
  ['.hero h1', 0, 'Give a voice<br>to <span>every melody.</span>', 'メロディに<br><span>声という個性を。</span>'],
  ['.hero-lead', 0, 'A voice with its own identity.', '声の個性を、歌声へ。'],
  ['.hero-description', 0, 'An independent project exploring how AI can capture the nuances of a human voice — timbre, intonation, and breath — and express them as singing.', '人間の声が持つ声質・イントネーション・ブレス。その細やかな表現をAIで捉え、歌声として再現することを目指す研究プロジェクト。'],
  ['.hero-actions .button', 0, 'Explore the project <span>↓</span>', 'プロジェクト概要 <span>↓</span>'],
  ['.hero-actions .button', 1, 'View on GitHub <span>↗</span>', 'GitHubで見る <span>↗</span>'],
  ['.hero-meta > span', 0, 'PROJECT <b>RG-SINGINGAI</b>', 'プロジェクト <b>RG-SINGINGAI</b>'],
  ['.hero-meta > span', 1, 'STATUS <b class="status-text">IN DEVELOPMENT</b>', 'ステータス <b class="status-text">開発中</b>'],
  ['.visual-card-top > span', 0, 'VOICE ANALYSIS / 001', '音声分析 / 001'],
  ['.visual-card-top > span', 1, '<span class="live-mark">● CONCEPT</span>', '<span class="live-mark">● コンセプト</span>'],
  ['.visual-card-bottom > span', 0, 'VOICE CHARACTER', '声の特徴'],
  ['.visual-card-bottom > strong', 0, '01 — HUMAN EXPRESSION', '01 — 人間らしい表現'],
  ['.float-tag', 0, '<span>01</span> TIMBRE', '<span>01</span> 声質'],
  ['.float-tag', 1, '<span>02</span> INTONATION', '<span>02</span> イントネーション'],
  ['.float-tag', 2, '<span>03</span> BREATH', '<span>03</span> ブレス'],
  ['.scroll-cue', 0, '<span></span> SCROLL TO EXPLORE', '<span></span> スクロールして見る'],
  ['.intro .section-index', 0, '01 / ABOUT', '01 / 概要'],
  ['.intro .kicker', 0, 'THE IDEA BEHIND THE PROJECT', 'プロジェクトのコンセプト'],
  ['.intro h2', 0, 'Not just a voice.<br><span>A singing identity.</span>', 'ただの声ではない。<br><span>歌声に、その人らしさを。</span>'],
  ['.intro-text p', 0, 'RG-SingingAI explores AI-based singing voice generation that aims to preserve the recognizable qualities of a human voice.', 'RG-SingingAIは、AI技術を用いて人間の声の特徴を学習し、その声らしさを保った歌声の生成を目指すプロジェクトです。'],
  ['.intro-text p', 1, 'Rather than focusing on pitch alone, the project considers timbre, intonation, and breath as parts of vocal expression. It explores a workflow involving recorded audio, musical data such as MIDI, dataset preparation, model training, and inference.', '単に音程を合わせるだけではなく、声質、イントネーション、息遣いといった表現の要素にも着目。録音した音声とMIDIなどの情報を活用し、学習用データの構築からモデルの学習・推論までを探求します。'],
  ['.intro-text .note', 0, 'Note: This project is under active development. Some items described here are goals for future implementation.', '※ 現在は開発・検証を進めている段階です。ここに記載した内容には、今後の実装目標が含まれます。'],
  ['.feature-card h3', 0, 'Voice Timbre', '声質'],
  ['.feature-card p', 0, 'Explore ways to represent and preserve the texture and individuality of a voice.', '声の質感や個性を特徴として捉え、再現することを目指します。'],
  ['.feature-card h3', 1, 'Intonation', 'イントネーション'],
  ['.feature-card p', 1, 'Study pitch movement and phrasing to move toward more natural singing expression.', '音高の変化やフレーズの抑揚を扱い、自然な歌唱表現を探ります。'],
  ['.feature-card h3', 2, 'Breath & Detail', 'ブレスと細かな表現'],
  ['.feature-card p', 2, 'Treat breath and subtle vocal nuances as important parts of expression.', 'ブレスや発声の細かなニュアンスも表現要素として考えます。'],
  ['#pipeline .section-index', 0, '02 / PIPELINE', '02 / 開発フロー'],
  ['#pipeline .kicker', 0, 'FROM RECORDING TO GENERATION', '録音から歌声生成まで'],
  ['#pipeline h2', 0, 'From human voice<br>to <span>AI expression.</span>', '人間の声から<br><span>AIによる歌声表現へ。</span>'],
  ['#pipeline .heading-aside', 0, 'An intended development workflow.<br>Each stage may change as research and implementation progress.', '想定している開発フロー。<br>各工程は研究・実装に合わせて更新されます。'],
  ['.pipeline-step h3', 0, 'Record', '録音'],
  ['.pipeline-step p', 0, 'Record a reference voice in a format such as WAV to prepare source audio for experiments.', '参照する声をWAV形式などで録音し、学習の基礎となる音声データを用意します。'],
  ['.pipeline-step .step-foot', 0, 'AUDIO INPUT', '音声入力'],
  ['.pipeline-step h3', 1, 'Analyze', '分析'],
  ['.pipeline-step p', 1, 'Analyze audio characteristics and explore how they can be aligned with information such as MIDI.', '音声から特徴を抽出・分析。MIDIなどの情報との対応付けを検討します。'],
  ['.pipeline-step .step-foot', 1, 'FEATURE EXTRACTION', '特徴抽出'],
  ['.pipeline-step h3', 2, 'Train', '学習'],
  ['.pipeline-step p', 2, 'Use prepared data to train models and evaluate approaches for representing vocal characteristics.', '整えたデータを用いてモデルを学習し、声の特徴を扱う方法を検証します。'],
  ['.pipeline-step .step-foot', 2, 'MODEL TRAINING', 'モデル学習'],
  ['.pipeline-step h3', 3, 'Generate', '生成'],
  ['.pipeline-step p', 3, 'Run inference from input data and evaluate the quality of singing voice generation or conversion.', '入力に基づく推論を行い、歌声の生成・変換の品質を評価します。'],
  ['.pipeline-step .step-foot', 3, 'INFERENCE OUTPUT', '推論結果'],
  ['#development .section-index', 0, '03 / DEVELOPMENT', '03 / 開発状況'],
  ['#development .kicker', 0, 'A WORK IN PROGRESS', '現在開発進行中'],
  ['#development h2', 0, 'Built step by step.', '一歩ずつ、慎重な開発。'],
  ['#development .heading-aside', 0, 'As an independent project, its scope and progress will evolve over time.', '個人開発のため、進捗や仕様は段階的に更新されます。'],
  ['.roadmap-state', 0, 'CURRENT', '現在'],
  ['.roadmap-row h3', 0, 'Foundation & experiments', '基盤整備・実験'],
  ['.roadmap-row p', 0, 'Establish the project foundation and explore audio-data handling and system structure.', 'プロジェクトの基盤整備、音声データの扱い方や構成の検討。'],
  ['.roadmap-state', 1, 'PLANNED', '予定'],
  ['.roadmap-row h3', 1, 'Dataset preparation', 'データセット構築'],
  ['.roadmap-row p', 1, 'Organize recordings, extract features, and build datasets for training.', '録音データの整理、特徴抽出、学習用データセットの構築。'],
  ['.roadmap-state', 2, 'PLANNED', '予定'],
  ['.roadmap-row h3', 2, 'Model training & inference', 'モデル学習・推論'],
  ['.roadmap-row p', 2, 'Prepare model training and inference workflows, then evaluate generated results.', 'モデルの学習・推論環境を整え、生成結果を評価。'],
  ['.tech-inner .section-index', 0, '04 / TECHNOLOGY', '04 / 技術構成'],
  ['.tech-inner .kicker', 0, 'TOOLS & ENVIRONMENT', '使用技術・開発環境'],
  ['.tech-inner h2', 0, 'Research powered<br>by <span>code.</span>', 'コードで進める<br><span>音声AIの研究。</span>'],
  ['.tech-items span', 0, 'Core development', '主要開発言語'],
  ['.tech-items span', 1, 'Deep learning framework', '深層学習フレームワーク'],
  ['.tech-items span', 2, 'GPU acceleration / recommended', 'GPUアクセラレーション / 推奨'],
  ['.tech-items span', 3, 'Audio and musical data', '音声・音楽データ'],
  ['.tech-note', 0, 'These are technologies and environments referenced by the README. Check the repository for current implementation status.', '記載はREADMEに示されている想定環境・利用技術です。実際の対応状況はリポジトリを確認してください。'],
  ['#repository .kicker', 0, 'OPEN DEVELOPMENT', 'オープンな開発'],
  ['.repo-content h2', 0, 'Follow the<br><span>evolution.</span>', '開発の<br><span>進化を追う。</span>'],
  ['.repo-content > p:not(.kicker)', 0, 'Source code, setup instructions, and development updates are available on GitHub.', 'ソースコード、セットアップ手順、開発状況はGitHubで公開しています。'],
  ['.repo-content .button', 0, 'Explore repository <span>↗</span>', 'リポジトリを見る <span>↗</span>'],
  ['.repo-mark span', 0, 'RG-SINGINGAI', 'RG-SINGINGAI'],
  ['.repo-mark small', 0, 'INDEPENDENT PROJECT', '個人開発プロジェクト'],
  ['.footer-copy', 0, '© 2026 RemGrowing RG-Project / RG-SingingAI', '© 2026 RemGrowing RG-Project / RG-SingingAI'],
  ['.footer > a:last-child', 0, 'GITHUB ↗', 'GITHUB ↗']
];

function applyLanguage(language) {
  const lang = language === 'ja' ? 'ja' : 'en';
  translations.forEach(([selector, index, english, japanese]) => {
    const element = document.querySelectorAll(selector)[index];
    if (element) element.innerHTML = lang === 'ja' ? japanese : english;
  });

  document.documentElement.lang = lang;
  document.title = lang === 'ja'
    ? 'RG-SingingAI — 声の個性を、歌声へ。'
    : 'RG-SingingAI — Voice, Reimagined.';
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = lang === 'ja'
    ? 'RG-SingingAI — 人間の声の個性と歌唱表現を再現するAI歌声合成プロジェクト。'
    : 'RG-SingingAI — an independent project exploring AI singing voice generation and vocal identity.';

  document.querySelectorAll('.lang-button').forEach(button => {
    const active = button.dataset.lang === lang;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  if (menuButton) menuButton.setAttribute('aria-label', lang === 'ja' ? 'メニューを開く' : 'Open menu');
  try { localStorage.setItem('rg-singingai-language', lang); } catch (_) {}
}

document.querySelectorAll('.lang-button').forEach(button => {
  button.addEventListener('click', () => applyLanguage(button.dataset.lang));
});

let savedLanguage = 'en';
try { savedLanguage = localStorage.getItem('rg-singingai-language') || 'en'; } catch (_) {}
applyLanguage(savedLanguage);

const revealTargets = document.querySelectorAll('.feature-card,.pipeline-step,.roadmap-row,.repo-panel');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => { el.classList.add('reveal'); observer.observe(el); });
}
