export const jpDictionary = {
    common: {
        changeLanguage: "言語を切り替え",
    },
    tools: {
        eyebrow: "オーディオエディター",
        title: "Slowed + Reverb",
        subtitle: "楽曲をドロップして、再生速度・ピッチ・リバーブ・EQを自在に調整。処理はすべてブラウザ内で完結するため、音声ファイルがサーバーに送信されることはありません。",
        uploadTitle: "ここに音声ファイルをドラッグ＆ドロップ",
        uploadHint: "MP3、WAV、AAC、OGG、FLACに対応（最大 100 MB）",
        uploadButton: "ファイルを選択",
        invalidType: "非対応のファイル形式です。MP3、WAV、AAC、OGG、またはFLACを選択してください。",
        tooLarge: "ファイルサイズが大きすぎます（上限 100 MB）。",
        decodeError: "音声ファイルを読み込めませんでした。別のファイルをお試しください。",
        fileInfo: "{name} — {duration}",
        controls: {
            speed: "再生速度（スピード）",
            speedDown: "テンポを下げる",
            speedUp: "テンポを上げる",
            speedHint: "0.5〜1.5× — テンポと音程が同時に変化します（Slowed効果）",
            preservePitch: "元の音程（ピッチ）を維持",
            pitch: "ピッチ微調整",
            reverb: "リバーブプリセット",
            noReverb: "リバーブなし",
            wet: "リバーブの深さ（Wet）",
            eqTitle: "イコライザー（EQ）",
            eqLow: "低音（Low）",
            eqMid: "中音（Mid）",
            eqHigh: "高音（High）",
        },
        transport: {
            play: "再生",
            pause: "一時停止",
            download: "WAVをダウンロード",
            volume: "音量",
            rendering: "音声を書き出し中...",
            stagePitch: "ピッチとテンポを調整中",
            stageFx: "リバーブとEQを適用中",
            stageEncode: "WAVファイルを生成中",
        },
        seo: {
            howTitle: "使い方",
            steps: [
                {
                    title: "楽曲を読み込む",
                    description: "お使いの端末からMP3、WAV、AAC、OGG、またはFLACファイルを選択します。",
                },
                {
                    title: "エフェクトを調整",
                    description: "速度を落としてSlowed効果をつけ、好みのリバーブやEQで音を整えます。",
                },
                {
                    title: "試聴して保存",
                    description: "リアルタイムで仕上がりをプレビューし、高音質なWAV形式でダウンロードできます。",
                },
            ],
            faqTitle: "よくある質問（FAQ）",
            faq: [
                {
                    q: "Slowed + Reverb（スロード＆リバーブ）とは何ですか？",
                    a: "楽曲のテンポを少し遅くし、深い残響（リバーブ）を加えることで、幻想的でエモーショナルな雰囲気を生み出すリミックス手法です。TikTokやYouTubeで広く親しまれています。",
                },
                {
                    q: "NightcoreやDaycoreの作成にも使えますか？",
                    a: "はい、可能です。速度を約1.3×に上げれば疾走感のある「Nightcore」風に、約0.75×に下げれば重厚でダークな「Daycore」風に仕上がります。",
                },
                {
                    q: "音声ファイルはサーバーにアップロードされますか？",
                    a: "いいえ、一切アップロードされません。音声処理はすべてお使いのブラウザ上でローカルに実行されるため、ファイルが外部に送信・保存される心配はありません。",
                },
                {
                    q: "対応しているファイル形式とサイズの上限は？",
                    a: "MP3、WAV、AAC、OGG、FLAC形式に対応しており、1ファイルあたり最大100MBまで読み込めます。編集後の音声は非圧縮のWAV形式で保存されます。",
                },
            ],
            privacyNote: "プライバシー保護：処理は100%ブラウザ内で完結し、サーバーへのアップロードは行われません。",
        },
    },
    cookieConsent: {
        title: "Cookieを使用しています",
        description: "言語設定などのCookieに加え、同意いただいた場合はパーソナライズ広告にもCookieを使用します。",
        learnMore: "プライバシーポリシー",
        accept: "すべて許可",
        decline: "必須のみ",
    },
} as const;
