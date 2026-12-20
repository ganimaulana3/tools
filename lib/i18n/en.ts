export const enDictionary = {
    common: {
        changeLanguage: "Change language",
    },
    tools: {
        eyebrow: "Audio Editor",
        title: "Slowed + Reverb",
        subtitle: "Drop your track and dial in the speed, pitch, reverb, and EQ. Everything runs locally in your browser — your files never leave your device.",
        uploadTitle: "Drag & drop your audio file here",
        uploadHint: "Supports MP3, WAV, AAC, OGG, and FLAC (max. 100 MB)",
        uploadButton: "Choose File",
        invalidType: "Unsupported file format. Please use MP3, WAV, AAC, OGG, or FLAC.",
        tooLarge: "File is too large (maximum 100 MB).",
        decodeError: "Couldn't read this audio file. Please try another one.",
        fileInfo: "{name} — {duration}",
        controls: {
            speed: "Speed",
            speedDown: "Slow down tempo",
            speedUp: "Speed up tempo",
            speedHint: "0.5–1.5× — shifts tempo and pitch together (classic slowed effect)",
            preservePitch: "Preserve original pitch",
            pitch: "Pitch Fine-Tune",
            reverb: "Reverb Preset",
            noReverb: "No Reverb",
            wet: "Reverb Mix (Wet)",
            eqTitle: "Equalizer",
            eqLow: "Bass (Low)",
            eqMid: "Mids (Mid)",
            eqHigh: "Treble (High)",
        },
        transport: {
            play: "Play",
            pause: "Pause",
            download: "Download WAV",
            volume: "Volume",
            rendering: "Rendering audio...",
            stagePitch: "Adjusting pitch & tempo",
            stageFx: "Applying reverb & EQ",
            stageEncode: "Encoding WAV file",
        },
        seo: {
            howTitle: "How It Works",
            steps: [
                {
                    title: "Drop Your Track",
                    description: "Select an MP3, WAV, AAC, OGG, or FLAC file from your device.",
                },
                {
                    title: "Dial In the Vibe",
                    description: "Slow down the speed, pick a reverb space, and tweak the EQ to taste.",
                },
                {
                    title: "Preview & Save",
                    description: "Listen to your mix in real time, then export it as a lossless WAV file.",
                },
            ],
            faqTitle: "Frequently Asked Questions",
            faq: [
                {
                    q: "What is slowed + reverb?",
                    a: "It's a remix style that slows down a track's tempo and adds lush reverb to create a dreamy, atmospheric, and emotional vibe — wildly popular on TikTok and YouTube.",
                },
                {
                    q: "Can I use this to make nightcore or daycore?",
                    a: "Absolutely. Boost the speed to around ~1.3× for an upbeat, high-pitched nightcore feel, or drop it down to ~0.75× for a deeper, heavier daycore sound.",
                },
                {
                    q: "Are my audio files uploaded to a server?",
                    a: "Not at all. All audio processing happens 100% locally inside your browser — your tracks are never uploaded or stored anywhere.",
                },
                {
                    q: "Which file formats and sizes are supported?",
                    a: "You can upload MP3, WAV, AAC, OGG, and FLAC files up to 100 MB each. Your final mix will be exported as a high-quality WAV file.",
                },
            ],
            privacyNote: "100% Private: All audio is processed locally in your browser with zero server uploads.",
        },
    },
    cookieConsent: {
        title: "We use cookies",
        description: "We use cookies for your preferences (language) and, with your consent, for personalized ads.",
        learnMore: "Privacy Policy",
        accept: "Accept all",
        decline: "Essential only",
    },
} as const;
