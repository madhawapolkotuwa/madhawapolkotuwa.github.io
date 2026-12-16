/* ===== Translations =====
   English lives in index.html itself (the page works and is indexed without JavaScript).
   Japanese lives here, keyed by the element's data-i18n (text/HTML) or data-i18n-attr (attributes).

   To change a Japanese string: edit it below.
   To add a new piece of text: give the element data-i18n="some.key" in index.html, then add
   "some.key": "日本語" here. A missing key is reported in the browser console and falls back to English.
   Values may contain simple inline HTML (<small>, <strong>, <i>, <sup>). */
window.MP_TRANSLATIONS = {
  ja: {
    /* meta + accessibility labels */
    "meta.title": "Madhawa Polkotuwa – 組込みシステムエンジニア",
    "meta.desc":
      "日本で働く組込みシステムエンジニア、Madhawa Polkotuwa。dsPIC33CH・STM32・SH7・ESP32向けのC/C++ファームウェア、リアルタイム信号処理、マイコン上のエッジAIを開発しています。",
    "a11y.skip": "本文へスキップ",
    "a11y.nav": "セクション",
    "a11y.lang": "言語",
    "a11y.profiles": "プロフィール",
    "a11y.reel": "スキルとプロジェクトのアニメーション要約",
    "a11y.creds": "資格・実績",

    /* header */
    "brand.role": "組込みシステムエンジニア",
    "nav.expertise": "専門分野",
    "nav.projects": "プロジェクト",
    "nav.experience": "職歴",
    "nav.skills": "スキル",
    "nav.open": "発信",
    "nav.links": "リンク",

    /* hero */
    "hero.eyebrow": "組込みシステム · ファームウェア · 信号処理 · エッジAI",
    "hero.h1a": "信号の中に隠れた",
    "hero.h1b": "ものを見つけ出す",
    "hero.h1c": "機械をつくる。",
    "hero.p1":
      "産業機械・車載・IoT分野で7年以上の経験を持つ、日本で働く組込みシステムエンジニアです。dsPIC33CH、STM32、ESP32などのマイコン向けにC/C++でファームウェアを開発し、リアルタイム信号処理を設計し、センサーと装置を操作する人とをつなぐソフトウェアを構築しています。",
    "hero.p2":
      "現在は、食品検査用金属検出機にSTM32N6（Cortex-M55）上で動作するエッジAI層を追加し、異物の分類精度向上と誤排除の低減に取り組んでいます。",
    "links.gh.sub": "コードとチュートリアル",
    "links.yt.sub": "動画チュートリアル",
    "links.md.sub": "技術記事",

    /* hero reel */
    "reel.s1.sub": "日本で働く組込みシステムエンジニア（7年以上）",
    "reel.s1.a": "組込みファームウェア",
    "reel.s1.b": "リアルタイム信号処理",
    "reel.s1.c": "マイコン上のエッジAI",
    "reel.s2.h": "ノイズ混じりの信号を、きれいに",
    "reel.s2.phase": "位相",
    "reel.s2.sub": "dsPIC33CHファームウェアでのリアルタイムCIC・FIRフィルタ",
    "reel.s3.h": "24チャンネルSQUID金属検出機",
    "reel.s3.ch": "チャンネル",
    "reel.s3.bias": "センサーを自動バイアス調整",
    "reel.s3.sub": "初号機はBattery Japan 2023に出展。EASSE 2025（台湾）の論文に共著者として参加",
    "reel.s4.h": "STM32N6上のエッジAI",
    "reel.s4.sub": "食品検査用金属検出機の誤排除低減をめざして",
    "reel.s4.a": "検出機のみ",
    "reel.s4.b": "検出機＋エッジAI",
    "reel.s4.key": "排除と判定",
    "reel.s5.h": "QNX上の車載Bluetooth",
    "reel.s5.sub": "マツダ車載ハンズフリー（HFT）のチップ変更に伴うファームウェア改修",
    "reel.s5.a": "旧チップを置き換え：BC41B143A06 → CSR8311A12",
    "reel.s5.b": "既存の設計資産を活かしBluetooth 4.2に対応",
    "reel.s5.c": "QNX RTOS・SH7760上で改修・デバッグ・テスト",
    "reel.s5.d": "Automotive SPICEのプロセスに沿って開発",
    "reel.s6.h": "8チャンネル信号処理プロセッサ",
    "reel.s6.sub": "CIC・IIR・FIRフィルタを載せたdsPIC33CHファームウェア。メインCPUとはCANで通信",
    "reel.s7.h": "使っている技術",
    "reel.s7.fw": "ファームウェア",
    "reel.s7.bus": "バス・通信プロトコル",
    "reel.s7.hmi": "組込みHMI",
    "reel.s7.ai": "エッジAI",
    "reel.s8.h": "オープンに発信",
    "reel.s8.a": "YouTubeのチュートリアル",
    "reel.s8.b": "GitHubのチュートリアルとプロジェクト",
    "reel.s8.c": "Mediumの手順解説記事",

    /* key facts */
    "facts.years": "組込み・産業システム開発の経験年数",
    "facts.dsp": "dsPIC33CHによるリアルタイム信号処理ファームウェア",
    "facts.squid": "SQUID検出システム（EASSE 2025 共著）",
    "facts.ai": "STM32N6（Cortex-M55）でのエッジAI試作・検証",

    /* 01 expertise */
    "exp.eyebrow": "専門分野",
    "exp.h": "センサーに近いところから、組込み開発を",
    "exp.lead":
      "仕事の中心はハードウェアに近い領域です。信号をサンプリングしてフィルタ処理するファームウェア、プロセッサ間でデータを運ぶバス、そしてその上に載るインターフェースやAIモデルを開発しています。",
    "exp.fw.h": "ファームウェアとマイコン",
    "exp.fw.p":
      "dsPIC33CH、STM32（F7/N6）、ESP32、SH7760向けに、C/C++でファームウェアを開発。ベアメタルとRTOS（QNX、FreeRTOS、Zephyr Project）の両方に対応。",
    "exp.dsp.h": "リアルタイム信号処理",
    "exp.dsp.p":
      "金属検出のためのCIC・FIRフィルタやノイズ平均化処理。8チャンネルのマイコン用ファームウェアから、DSPを用いた24チャンネルのデータ収集まで。",
    "exp.bus.h": "バスと通信",
    "exp.bus.p":
      "CPU・センサー・アナログフロントエンド間のCAN、SPI、UART、I2C、RS-232。デバイス側のBluetoothとWi-Fi。PLC・PCとのOPC UA、EtherNet/IP、SLMP、MQTT。",
    "exp.hmi.h": "組込みHMI",
    "exp.hmi.p": "STM32クラスのハードウェア上で、Qt（C++/QML）、Qt for MCUs、LVGLを用いた機器のUIを開発。",
    "exp.ai.h": "マイコン上のエッジAI",
    "exp.ai.p":
      "Edge Impulse、STM32Cube.AI、PyTorch、Keras、TensorFlowを用いて、STM32N6向けにAIモデルを設計・学習・展開。",
    "exp.std.h": "車載・規制対応システム",
    "exp.std.p":
      "Automotive SPICEのプロセスに沿った車載ハンズフリーユニットのファームウェアと、製薬機械向けの21 CFR Part 11対応ソフトウェア。",

    /* 02 demo (static text; the live labels are in signal-chain.js) */
    "demo.eyebrow": "インタラクティブデモ",
    "demo.h": "生の信号がきれいになる様子を見る",
    "demo.lead":
      "dsPIC33CHファームウェアの信号処理チェーンを再現した、JavaScript製のライブモデルです。16ビットADC、整数CICデシメータ、Q15の窓関数法sinc FIR、Q15の位相回転で構成されています。設定を変えると、すべての段が即座に反応します。",
    "demo.b2": "2 · CICデシメータ",
    "demo.b3": "3 · FIRフィルタ",
    "demo.b4": "4 · 位相シフト",
    "demo.c1": "1 · ADC出力",
    "demo.c2": "2 · CIC出力（＋デジタルゲイン）",
    "demo.c3": "3 · FIR出力",
    "demo.c4": "4 · 位相シフト後の出力",
    "demo.l2": '<i class="ka"></i>HX<i class="kb"></i>HY<i class="kg"></i>ADC HX（ゴースト）',
    "demo.l3":
      '<i class="ka"></i>HX<i class="kb"></i>HY<i class="kg"></i>CIC HX（ゴースト） &nbsp;|&nbsp; 右: |H(f)|（dB）、破線 = 入力周波数',
    "demo.l4": '<i class="ka"></i>X′<i class="kb"></i>Y′<i class="kg"></i>FIR HX（ゴースト、回転前）',

    /* 03 projects */
    "proj.eyebrow": "プロジェクト",
    "proj.h": "主な組込みプロジェクト",
    "proj.lead": "職務経歴から、ファームウェアおよびハードウェアに関わる開発を中心に紹介します。",

    "p1.when": "2026年7月〜現在",
    "p1.where": "ニッカ電測 · 開発部（研究）",
    "p1.h": "食品検査用金属検出機へのエッジAI導入",
    "p1.p":
      "既存の金属検出機に、STM32N6570-DK上で動作するエッジAI層を追加。既存の信号処理系やフロントエンドのハードウェアは変更せずに、異物の分類精度向上と誤排除の低減を図ります。",
    "p1.a": "AIモデルの開発・評価（stm32ai-modelzooの学習済みモデルの活用、Edge Impulseによる学習、STM32Cube.AIによるSTM32N6への実装）。",
    "p1.b": "フィルタ処理後の検出信号から得たリサージュ波形を画像化し、CNNで金属異物と製品（食品）の信号を判別する手法を検証中。YOLOや音声分類モデルを応用した手法とも比較。",
    "p1.c":
      "最適な入力データ・データセットを評価し、データ収集・ラベリング担当メンバーへフィードバック。",
    "p1.d": "データセット評価から学習、STM32N6への実装までの開発フローを構築（現在、評価中）。事前にSTM32N6上で顔認識・YOLO・音声分類などの試作を行っていたため、短期間で立ち上げることができた。",
    "p1.role": "6名体制 · AIモデルの開発・評価を担当",

    "p2.when": "2021年12月〜2022年6月、2025年7月〜2026年1月",
    "p2.where": "ニッカ電測 · 開発部",
    "p2.h": "8チャンネル信号処理ファームウェア",
    "p2.p":
      "産業用金属検出機の新規開発。検出コイルの信号をデジタル処理し、メインCPUへ送る信号処理CPU（dsPIC33CH）のファームウェアを担当。外付けADCとはSPI、メインCPUとはCANで接続。",
    "p2.a": "8ch信号処理ファームウェアの設計・実装（C、一部アセンブラ）。",
    "p2.b": "信号処理チェーンの設計：CICフィルタによるデシメーション、IIRフィルタによるDC成分除去、FIRバンドパスフィルタ、位相補正、固定小数点演算によるゲイン調整。",
    "p2.c": "メインCPUとのCAN双方向通信、および感度自動設定機能の実装。",
    "p2.d": "ImGui／SDL3でPC用テストツールを開発し、USB-CAN経由で波形確認とフィルタ処理の検証を実施。",
    "p2.e": "DC成分とドリフトをフィルタで除去する構成に見直し、電源投入後やゲイン変更後の信号の安定待ちを解消。感度自動設定も原則1回の製品通過で完了できるフローに改善。",
    "p2.role": "信号処理部分を単独で担当 · 6名体制",

    "p3.when": "2026年1月〜2026年6月",
    "p3.where": "ニッカ電測 · 開発部",
    "p3.h": "メイン・表示CPUをルネサスからSTM32F7へ移行",
    "p3.p":
      "既存・新型金属検出機のメインCPUおよび表示CPUを、ルネサス（R5F72867N100FA）からSTM32F7へ移行。",
    "p3.a": "既存Cコードの解析とSTM32F7への移植。",
    "p3.b": "FreeRTOSによるタスク構成の設計。",
    "p3.c": "CAN／SPI／UART通信の実装。",
    "p3.d": "Qt for MCUs（C++／QML）による表示画面の基盤開発。",
    "p3.e": "FreeRTOSとQt for MCUsを組み合わせた開発基盤を単独で構築。現在は他メンバーが同基盤上で各機能を開発しており、本人は動作検証を担当。",
    "p3.role": "単独で担当（基盤構築）",

    "p4.when": "2022年6月〜2024年4月",
    "p4.where": "ニッカ電測 · 豊橋技術科学大学との共同研究",
    "p4.h": "金属異物を検出する24チャンネルSQUID検出システム",
    "p4.p":
      "超伝導センサー（HTS SQUID）を用いた高精度な金属異物検出機。初号機はBattery Japan 2023に、第2世代機はBattery Japan 2025に出展。",
    "p4.a":
      "24チャンネルのデータ収集ソフトウェア（C++/MFC、PCIe DAQ）を開発し、リアルタイムのオシロスコープ表示と装置制御を実装。",
    "p4.b": "PC上でのリアルタイム信号処理（CIC/FIR）を設計。",
    "p4.c": "PCI-1000を介してSQUIDセンサーを制御・調整する独自シリアル通信プロトコルSCC（RS-232）を開発。",
    "p4.d": "8個のジョセフソン接合センサーの自動バイアス調整アルゴリズムを開発。",
    "p4.e":
      "24ch処理を最適化してデータ処理時間を短縮し、8個のSQUIDセンサーのバイアス調整を自動化して装置立ち上げ時の調整作業を省力化。",
    "p4.f": "本装置に関する論文に共著者として参加（EASSE 2025〔2025年3月、台湾・宜蘭〕で発表、2026年7月掲載）。",
    "p4.role": "ソフトウェア開発を単独で担当 · 6名体制",
    "p4.link": "ResearchGateで論文を読む",

    "p5.when": "2020年3月〜2020年11月",
    "p5.where": "アウトソーシングテクノロジー · 開発部",
    "p5.h": "マツダ車載ハンズフリー（HFT）：Bluetoothチップ変更に伴うファームウェア改修",
    "p5.p": "Bluetoothチップの生産終了（EOL）に伴い、マツダ車載ハンズフリーユニット（HFT）のBluetoothデバイスを新チップへ切り替え（BC41B143A06 → CSR8311A12、Bluetooth 2.1 → 4.2）。既存の設計資産を活かし、ソフトウェアはBluetoothデバイスの制御部のみを変更。",
    "p5.a": "既存ソースコード（C）を解析し、Bluetoothデバイス制御部の変更箇所を特定。",
    "p5.b": "QNX Momenticsによる開発環境の構築（QNX Neutrino RTOS、SH7760）。",
    "p5.c": "新チップに合わせたBluetooth制御部のファームウェア改修、デバッグ、テスト（Automotive SPICEのソフトウェアエンジニアリングプロセスに沿って実施）。",
    "p5.role": "ソフトウェアチーム5名 · ファームウェア改修・デバッグ・テストを担当",

    "p6.when": "2019年8月〜2020年2月",
    "p6.where": "アウトソーシングテクノロジー · 開発部",
    "p6.h": "ESP32スマートホーム照明システム",
    "p6.p": "Wi-Fi/Bluetooth接続と赤外線による人感検知で自動制御を行う、スマート照明システム。",
    "p6.a": "照明制御とWi-Fi/Bluetooth通信を行うESP32ファームウェアを設計。",
    "p6.b": "赤外線センサーによる自動制御を追加し、環境・ネットワーク安定性試験を実施。",
    "p6.c": "モバイルアプリとの互換性確保に協力。",
    "p6.role": "3名体制",
    "p6.tag": "赤外線センサー",

    "other.h": "そのほか：産業用PC・Webソフトウェア",
    "other.lead": "組込み開発と並行して、装置を動かし監視するPC側・Web側のソフトウェアも開発しています。",
    "other.cfr.t": "21 CFR Part 11対応制御ソフトウェア <small>2024年5月〜2025年6月</small>",
    "other.cfr.d":
      "NTXシリーズ向けのFDA準拠機械制御ソフトウェア（C#、.NET 8/WPF）。HMI設計、SQL Serverによるバッチ・レシピデータ管理、LDAPによるユーザー認証、OPC UA/EtherNet/IPによるPC–PLC間リアルタイム通信を実装し、製薬市場への参入を実現。",
    "other.viewer.t": "暗号化機械データビューア",
    "other.viewer.d":
      "暗号化された機械データを復号・フィルタ処理し、電子署名付きPDFで出力するC# Windows Formsツール。",
    "other.web.t": "社内Webツール",
    "other.web.d":
      "LDAPのユーザー・グループ管理ツールと、SLMPによる三菱電機製PLCのリアルタイム監視・制御システム。いずれもASP.NET Core（SignalR）とReact + TypeScriptで単独開発。",
    "other.yazaki.t": "設備プログラム・品質管理 <small>2020年12月〜2021年10月</small>",
    "other.yazaki.d":
      "矢崎部品にて、自動車用電線を製造するコア撚線機のプログラム管理、PLC盤の保守・不具合対応、規格を維持した品種切り替えを担当。",

    /* 04 experience */
    "career.eyebrow": "職歴",
    "career.h": "職務経歴",
    "c1.when": "2021年12月〜現在",
    "c1.h": "ニッカ電測株式会社",
    "c1.pos": "システム開発エンジニア · 開発部",
    "c1.p":
      "産業用金属検出機のファームウェア、リアルタイム信号処理、機械制御ソフトウェアを開発。dsPIC33CH信号処理プロセッサ、STM32F7への移行、24チャンネルSQUIDシステムなどを担当。2026年からはSTM32N6でのエッジAI研究に従事。",
    "c2.when": "2020年12月〜2021年10月",
    "c2.h": "矢崎部品株式会社（裾野工場）",
    "c2.pos": "設備プログラム・品質管理担当（契約社員） · 導体チーム",
    "c2.p":
      "自動車エンジンおよびエアバッグ向けの撚り線を製造するコア撚線機のプログラム、PLC盤の保守、規格に沿った製品品質の維持を担当。",
    "c3.when": "2019年8月〜2020年11月",
    "c3.h": "株式会社アウトソーシングテクノロジー",
    "c3.pos": "組込みシステム開発エンジニア · 開発部",
    "c3.p":
      "QNX RTOSとSH7760上の車載Bluetoothファームウェア、ESP32スマート照明のファームウェアを開発。日本でのキャリアのスタート。",
    "c4.when": "2014年〜2019年",
    "c4.h": "ペーラーデニヤ大学（スリランカ）",
    "c4.pos": "工学部 · 電気電子工学",
    "c4.p":
      "在学中、Biomedical Engineering Services（2016年）でエレクトロニクスエンジニア、セイロン電力庁（2017年）で電気エンジニアとしてインターンを経験。",

    /* 05 skills */
    "skills.eyebrow": "スキル",
    "skills.h": "技術スキル",
    "sk.lang": "プログラミング言語",
    "sk.mcu": "マイコン",
    "sk.os": "RTOS・OS",
    "sk.dsp": "信号処理",
    "sk.dsp.avg": "ノイズ平均化",
    "sk.dsp.daq": "多チャンネルデータ収集",
    "sk.bus": "インターフェース・プロトコル",
    "sk.hmi": "組込みHMI",
    "sk.ai": "エッジAI",
    "sk.pc": "PC・Web",
    "sk.proc": "開発プロセス・ツール",
    "sk.proc.wf": "ウォーターフォール",
    "cred.pub.h": "論文",
    "cred.pub.p": "共著。装置のPC制御ソフトウェア（C++、デジタル信号処理を含む）を設計・開発。",
    "cred.courses.h": "最近の受講コース",
    "cred.c1": "Edge Impulse · 2026年8月",
    "cred.c2": "Arm · 2026年9月",
    "cred.c3": "IBM · 2026年10月",
    "cred.lang.h": "語学",
    "cred.en": "英語",
    "cred.ja": "日本語",

    /* 06 open source */
    "open.eyebrow": "オープンソースと執筆",
    "open.h": "見て、読んで、フォークして",
    "open.lead":
      "上のプロジェクトは本業です。こちらは、チュートリアル動画、ステップバイステップの記事、そのコードなど、オープンに公開しているものです。",
    "open.yt": "YouTube",
    "open.gh": "GitHub",
    "open.md": "Medium",
    code: "コード",
    "v0.aria": "視聴: Raspberry PiでのLinuxドライバ開発",
    "v0.h": "Raspberry PiでのLinuxドライバ開発",
    "v0.p": "Linuxカーネルドライバ開発の実践的な基礎を、基本から実装まで一歩ずつ身につけられるチュートリアルシリーズ。",
    "v1.aria": "視聴: CでArduinoをベアメタルプログラミング（IDEなし）",
    "v1.h": "CでArduinoをベアメタルプログラミング（IDEなし）",
    "v1.p": "Arduino IDEもコアライブラリも使わず、Uno搭載のATmega328Pをレジスタレベルでプログラミングします。",
    "v2.aria": "視聴: STM32F7のSDRAM：FMC設定、タイミング、ライブメモリテスト",
    "v2.h": "STM32F7のSDRAM：FMC設定、タイミング、ライブメモリテスト",
    "v2.p": "素のMCUから、外部SDRAMの読み書きテストが動くところまで。",
    "v3.aria": "視聴: FreeRTOSの同期プリミティブ",
    "v3.h": "FreeRTOSの同期プリミティブ",
    "v3.p": "STM32を使った動画シリーズ。",
    "v7.aria": "視聴: ZephyrによるRTOSの同期",
    "v7.h": "ZephyrによるRTOSの同期",
    "v7.p": "Zephyr ProjectでRTOSの同期プリミティブを学ぶ動画シリーズ。導入編から順に解説します。",
    "v4.aria": "視聴: DrinksBar（Qt for MCUsのドリンク注文システム）",
    "v4.h": "DrinksBar：Qt for MCUsのドリンク注文システム",
    "v4.p": "STM32F769 Discoveryボード上で動作する、Qt for MCUsで構築した組込みアプリケーション。",
    "v5.aria": "視聴: Raspberry Pi上のカスタムe-bikeダッシュボード",
    "v5.h": "Raspberry Pi上のカスタムe-bikeダッシュボード",
    "v5.p": "LVGLとSquareLine Studioで構築。",
    "v6.aria": "視聴: SDL3とDear ImGuiによるリアルタイムオシロスコープ",
    "v6.h": "SDL3とDear ImGuiによるリアルタイムオシロスコープ",
    "v6.p": "シンプルで効率的なデスクトップ向けオシロスコープ。C++で記述。",
    "open.allvids": "MP Codingチャンネルの全動画を見る",
    "r1.d": "Raspberry Pi上で、組込みシステム向けLinuxカーネルドライバ開発を一歩ずつ学べます。",
    "r2.d": "SquareLine Studioを使った、STM32F429向けカスタムLVGLインターフェース。",
    "r3.d": "SDLとDear ImGuiによるリアルタイムオシロスコープ。",
    "r4.d": "Visual Studio CodeでQtアプリケーションを構築。",
    "r5.d": "WPFアプリケーション向けのカスタムページネーションコントロール。",
    "r6.d": "Zephyr ProjectによるRTOSの同期プリミティブ。",
    "open.allrepos": "すべてのリポジトリを見る",
    "open.mdp": "組込みシステム、低レイヤープログラミング、実プロジェクトから得た学びについての、ステップバイステップの記事。",
    "open.mdlink": "Mediumで記事を読む",

    /* 07 links + footer */
    "links.eyebrow": "リンク",
    "links.h": "活動をもっと見る",
    "links.gh.d": "ファームウェアのチュートリアル、組込みデモ、ツール",
    "links.yt.d": "STM32、RTOS、Linuxドライバ、HMIの動画チュートリアル",
    "links.md.d": "ステップバイステップの技術記事",
    "links.li.d": "職務プロフィール",
    "footer.a": "© 2026 Madhawa Polkotuwa · MP Coding",
    "footer.top": "ページの先頭へ ↑",
  },
};
