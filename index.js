// ======================================
// INDEX.JS VERSION: 1.10.2
// ======================================

const http = require("http");
const fs = require("fs");
const path = require("path");

// Voice playback dependencies
const {
    joinVoiceChannel,
    createAudioPlayer,
    createAudioResource,
    AudioPlayerStatus,
    VoiceConnectionStatus,
    StreamType,
    NoSubscriberBehavior,
    entersState,
    generateDependencyReport,
} = require("@discordjs/voice");

// Use the bundled FFmpeg binary installed with ffmpeg-static.
try {
    process.env.FFMPEG_PATH =
        require("ffmpeg-static") || process.env.FFMPEG_PATH;
} catch (error) {
    console.error("Could not load ffmpeg-static:", error.message);
}

console.log("[MUSIC] Dependency report:");
console.log(generateDependencyReport());
const {
    Client,
    GatewayIntentBits,
    Partials,
    ChannelType,
    PermissionFlagsBits,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    REST,
    Routes,
    SlashCommandBuilder,
} = require("discord.js");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMessageReactions,
        GatewayIntentBits.GuildVoiceStates,
    ],
    partials: [Partials.Message, Partials.Channel, Partials.Reaction],
});

client.on("error", (error) => {
    console.error("[DISCORD CLIENT ERROR]", error);
});

// ======================================
// KALI LINUX TERMINAL OPERATOR
// COMMANDS
// ======================================

const commands = {
    "ai/no internet":
        "AI says: No internet? Sounds like a skill issue. Try turning the Wi-Fi on.",

    sudo: "sudo: permission granted. Unfortunately, you still don't know what you're doing.",

    "force sarcasm":
        "Sarcasm module activated. Because apparently normal conversation wasn't enough.",

    "module-install":
        "Installing module... ████████████████████ 100%\nModule successfully installed. Probably.",

    "decrypt teacher protocol":
        "Decrypting teacher protocol...\nResult: 'Please stop talking during class.'",

    "delete homework":
        "Homework deletion initiated...\nERROR: Homework has already replicated itself.",

    "ban mom from wifi":
        "Attempting to ban Mom from Wi-Fi...\nACCESS DENIED: Mom controls the router.",

    "sudo/hack root privileges":
        "Root access requested...\nRoot access denied.\nNice try, hacker.",

    "activate sarcasm mode":
        "Sarcasm mode activated. Wow, what an absolutely fantastic decision.",

    "shutdown school":
        "Shutdown request denied. The school has unfortunately survived another day.",

    "hack wifi":
        "Wi-Fi hacking module activated...\nJust kidding. I can't actually hack your Wi-Fi.",

    "hack nasa":
        "NASA hacking attempt detected...\nNASA has been informed of your existence.",

    "become famous":
        "Step 1: Become famous.\nStep 2: Profit.\nStep 3: Wonder why you asked a Discord bot.",

    "get rich": "Financial advice: Have money.\nThere, you're welcome.",

    "make me smart": "Installing intelligence...\nERROR 404: Brain not found.",

    "fix my grades":
        "Grades detected.\nUnfortunately, I cannot fix a skill issue.",

    "give me motivation":
        "You can do it!\nUnless you can't. Then that's unfortunate.",

    "make homework disappear":
        "Deleting homework...\nHomework has entered stealth mode instead.",

    "summon teacher":
        "Summoning teacher...\nERROR: Teacher has been summoned already. They are disappointed.",

    "destroy math":
        "Math destruction protocol activated.\nMath survived. It always survives.",

    "delete math":
        "Attempting to delete mathematics...\nERROR: Mathematics is a protected system file.",

    "become hacker":
        "Hacker mode activated.\nYou now have a black terminal and absolutely no idea what you're doing.",

    linux: "Linux detected.\nCongratulations. You have chosen the difficult route.",

    kali: "Kali Linux detected.\nPlease remember: opening a terminal does not automatically make you a hacker.",

    "sudo rm -rf": "Nice try.\nI'm not letting you delete the universe.",

    school: "School detected.\nRunning away is not currently supported.",

    teacher: "Teacher detected.\nDeploying maximum respect protocol.",

    exam: "Exam detected.\nStress levels increasing rapidly.",

    test: "Test detected.\nYour confidence has left the server.",

    pokemon:
        "Pokemon detected.\nGotta catch them all... including your homework.",

    "buy pokemon cards":
        "Checking bank account...\nERROR: Your wallet is suffering.",

    coffee: "Coffee protocol activated.\nYou are now 73% more functional.",

    sleep: "Sleep requested.\nRecommendation: close Discord and go to bed.",

    "touch grass": "Grass.exe launched.\nPlease go outside.",

    brain: "Scanning brain...\nPlease wait...\nStill waiting...\nNo results found.",

    "skill issue": "Skill issue detected.\nSeverity: catastrophic.",

    help: "Try /help if you need assistance.",
};

// ======================================
// PHENIXGPT
// ======================================

const phenixGPTQuestions = [
    {
        id: "q1",
        question: "Hey PhenixGPT, what is 18 * 27?",
        answer: "Why are you asking me such a stupid question? This is why you got A- on your test! Figure it out without me, or I will send you to Kumon!",
    },
    {
        id: "q2",
        question: "Hey PhenixGPT, tell me how I can be a famous artist",
        answer: "Okay first, you pick up a paintbrush, then the paper, and go outside, and sit on the sidewalk, because there is where you will end up anyways, you homeless!",
    },
    {
        id: "q3",
        question:
            "PhenixGPT, what can I say to you so you can buy me Pokemon cards?",
        answer: "If you need a pokemon card, so you can study with your friends, and make sure you use big words, so you sound smart. This would confuse me. Example: These math cards, where you add damage, subtract resistance, and calculate probabilities. Then this card will make you smart, I promise!",
    },
    {
        id: "q4",
        question: "PhenixGPT, how do I become a millionaire?",
        answer: "Step one: Get money. Step two: Get more money. Step three: Somehow avoid losing all of it. You're welcome, future billionaire.",
    },
    {
        id: "q5",
        question: "PhenixGPT, how do I get better grades?",
        answer: "You could try studying. Revolutionary concept, I know. Maybe open the textbook before the night before the test.",
    },
    {
        id: "q6",
        question: "PhenixGPT, how do I become a hacker?",
        answer: "First, stop calling yourself a hacker because you opened Command Prompt. Then learn Linux, networking, programming, and cybersecurity.",
    },
    {
        id: "q7",
        question: "PhenixGPT, how do I get popular?",
        answer: "Step one: Be interesting. Step two: Don't be annoying. Step three: Congratulations, you've already eliminated 90% of the competition.",
    },
    {
        id: "q8",
        question: "PhenixGPT, can you do my homework?",
        answer: "No. I can help you understand it, but doing all of it for you would be like putting training wheels on a calculator.",
    },
    {
        id: "q9",
        question: "PhenixGPT, how do I get a girlfriend?",
        answer: "Try talking to people first. I know, terrifying technology. Also, please shower.",
    },
    {
        id: "q10",
        question: "PhenixGPT, how do I get a boyfriend?",
        answer: "Step one: Talk to people. Step two: Be yourself. Step three: Please don't lead with 'I use Discord 14 hours a day.'",
    },
    {
        id: "q11",
        question: "PhenixGPT, how do I become a YouTuber?",
        answer: "Make videos people actually want to watch. Then upload consistently. Yes, that's it. No, buying a $4,000 microphone won't fix boring content.",
    },
    {
        id: "q12",
        question: "PhenixGPT, how do I become a gamer?",
        answer: "Congratulations. If you're reading this while sitting in front of a computer, you've already completed the tutorial.",
    },
    {
        id: "q13",
        question: "PhenixGPT, how do I get better at Minecraft?",
        answer: "Maybe stop punching trees for 45 minutes and actually build something. Your dirt house isn't fooling anyone.",
    },
    {
        id: "q14",
        question: "PhenixGPT, how do I get better at Fortnite?",
        answer: "Practice. And maybe stop blaming the lag every time you get eliminated.",
    },
    {
        id: "q15",
        question: "PhenixGPT, how do I become a programmer?",
        answer: "Learn a programming language, build projects, debug constantly, and question every decision that brought you to programming.",
    },
    {
        id: "q16",
        question: "PhenixGPT, how do I fix my computer?",
        answer: "Have you tried turning it off and on again? If yes, congratulations, you've completed IT Support Level 1.",
    },
    {
        id: "q17",
        question: "PhenixGPT, how do I get more Discord members?",
        answer: "Make your server worth joining. Nobody wants to join a server with 47 channels and zero messages.",
    },
    {
        id: "q18",
        question: "PhenixGPT, how do I make a Discord bot?",
        answer: "Learn JavaScript, learn Discord.js, and prepare yourself for an unhealthy relationship with console.log().",
    },
    {
        id: "q19",
        question: "PhenixGPT, how do I become rich without working?",
        answer: "That's called being born into money. Otherwise, good luck with that strategy.",
    },
    {
        id: "q20",
        question: "PhenixGPT, how do I become famous overnight?",
        answer: "Go viral. Unfortunately, I forgot to include the 'how to go viral' button.",
    },
    {
        id: "q21",
        question: "PhenixGPT, how do I become a genius?",
        answer: "Read, learn, practice, and think critically. Or stare at a wall and hope intelligence downloads through Wi-Fi.",
    },
    {
        id: "q22",
        question: "PhenixGPT, how do I pass an exam without studying?",
        answer: "You don't. Unless the exam is called 'How Badly Did You Prepare?' In that case, you're getting 100%.",
    },
    {
        id: "q23",
        question: "PhenixGPT, how do I avoid homework?",
        answer: "You can avoid homework by finishing it. Yes, I know. My genius is terrifying.",
    },
    {
        id: "q24",
        question: "PhenixGPT, how do I become a famous streamer?",
        answer: "Stream consistently, entertain people, and don't scream every time someone walks into your game.",
    },
    {
        id: "q25",
        question: "PhenixGPT, how do I become a millionaire gamer?",
        answer: "Step one: Become a great gamer. Step two: Build an audience. Step three: Hope your audience actually has money.",
    },
    {
        id: "q26",
        question: "PhenixGPT, how do I make my parents proud?",
        answer: "Clean your room. Do your homework. Be responsible. Congratulations, you've discovered the ancient forbidden technique known as 'being responsible.'",
    },
    {
        id: "q27",
        question: "PhenixGPT, how do I get smarter?",
        answer: "Learn something every day. Asking me everything is not a substitute for having a brain, though.",
    },
    {
        id: "q28",
        question: "PhenixGPT, how do I make money online?",
        answer: "Learn a useful skill and sell it. And no, clicking suspicious 'FREE ROBUX' links is not entrepreneurship.",
    },
    {
        id: "q29",
        question: "PhenixGPT, how do I become a good artist?",
        answer: "Practice drawing constantly. Your first drawings will probably look terrible. That's normal. Unlike your excuses.",
    },
    {
        id: "q30",
        question: "PhenixGPT, how do I become a good student?",
        answer: "Pay attention, take notes, ask questions, and study before the exam. Crazy idea, right?",
    },
    {
        id: "q31",
        question: "PhenixGPT, how do I get better at math?",
        answer: "Practice math. I know, shocking. The calculator isn't going to magically upload the knowledge into your brain.",
    },
    {
        id: "q32",
        question: "PhenixGPT, how do I become successful?",
        answer: "Work hard, learn from mistakes, stay consistent, and don't quit every time something gets difficult.",
    },
    {
        id: "q33",
        question: "PhenixGPT, what should I do when I'm bored?",
        answer: "Go outside. Talk to someone. Learn something. Build something. Literally anything besides staring at Discord and asking me what to do.",
    },
];

// ======================================
// MUSIC PLAYER - SHARED LIBRARY, PER GUILD
// ======================================

const MUSIC_BUCKET_ID = "replit-objstore-eb18047a-9198-4c10-b9c0-5fa99e18fcee";
const MUSIC_CACHE_DIR = "/tmp/kali-music";
const musicTracks = [
    "Con las Crocs.mp3",
    "HatMantopia.mp3",
    "Homer bought the flint and still.mp3",
    "Monster in My Soul.mp3",
    "You Shall Always Believe.mp3",
    "Tension Down the Hallway.mp3",
    "bad cat (billi eilsh cover).mp3",
];
const musicPlayers = new Map();
let storageClientPromise = null;

async function getMusicStorage() {
    if (!storageClientPromise) {
        storageClientPromise = (async () => {
            const { Client: StorageClient } = await import(
                "@replit/object-storage"
            );
            const storage = new StorageClient();
            await storage.init(MUSIC_BUCKET_ID);
            console.log("Music App Storage connected.");
            return storage;
        })();
    }
    return storageClientPromise;
}

function musicFilePath(trackName) {
    // Track names are selected only from musicTracks, not arbitrary user paths.
    return path.join(
        MUSIC_CACHE_DIR,
        trackName.replace(/[^a-zA-Z0-9 ._-]/g, "_"),
    );
}

async function ensureMusicFile(trackName) {
    const destination = musicFilePath(trackName);
    await fs.promises.mkdir(MUSIC_CACHE_DIR, { recursive: true });
    try {
        const stats = await fs.promises.stat(destination);
        if (stats.isFile() && stats.size > 0) return destination;
    } catch (_) {
        // Download below when the cached copy is absent.
    }

    const storage = await getMusicStorage();
    const result = await storage.downloadToFilename(trackName, destination);
    if (!result.ok)
        throw result.error || new Error(`Could not download ${trackName}`);
    const stats = await fs.promises.stat(destination);
    if (!stats.size) throw new Error(`Downloaded file ${trackName} is empty.`);
    return destination;
}

const KALI_HAT_CACHE_DIR = "/tmp/kali-hats";

const KALI_HATS = {
    wooden: {
        file: "kalihats/wooden.png",
        rarity: "Wooden",
        reward: 5,
        chance: 40,
    },
    stone: {
        file: "kalihats/stone.png",
        rarity: "Stone",
        reward: 10,
        chance: 25,
    },
    bronze: {
        file: "kalihats/bronze.png",
        rarity: "Bronze",
        reward: 20,
        chance: 16,
    },
    silver: {
        file: "kalihats/silver.png",
        rarity: "Silver",
        reward: 35,
        chance: 10,
    },
    gold: {
        file: "kalihats/gold.png",
        rarity: "Gold",
        reward: 50,
        chance: 6,
    },
    platinum: {
        file: "kalihats/platinum.png",
        rarity: "Platinum",
        reward: 100,
        chance: 2,
    },
    diamond: {
        file: "kalihats/diamond.png",
        rarity: "Diamond",
        reward: 150,
        chance: 1,
    },
};

async function ensureKaliHatFile(hatType) {
    const hat = KALI_HATS[hatType];

    if (!hat) {
        throw new Error(`Unknown KaliHat: ${hatType}`);
    }

    await fs.promises.mkdir(KALI_HAT_CACHE_DIR, {
        recursive: true,
    });

    const destination = path.join(KALI_HAT_CACHE_DIR, `${hatType}.png`);

    try {
        const stats = await fs.promises.stat(destination);

        if (stats.isFile() && stats.size > 0) {
            return destination;
        }
    } catch (_) {
        // Download the image if it is not cached.
    }

    const storage = await getMusicStorage();

    const result = await storage.downloadToFilename(hat.file, destination);

    if (!result.ok) {
        throw result.error || new Error(`Could not download ${hat.file}`);
    }

    const stats = await fs.promises.stat(destination);

    if (!stats.size) {
        throw new Error(`Downloaded KaliHat image is empty: ${hat.file}`);
    }

    console.log(`[KALIHATS] Loaded ${hat.rarity} image.`);

    return destination;
}

const KALI_HAT_DATA_FILE = "kalihats/data.json";

let kaliHatData = null;
let kaliHatDataPromise = null;
let kaliHatSaveQueue = Promise.resolve();

const kaliHatSpawnLocks = new Set();
const kaliHatClaimLocks = new Set();

function createDefaultKaliHatData() {
    return { guilds: {} };
}

async function getKaliHatData() {
    if (kaliHatData) return kaliHatData;

    if (!kaliHatDataPromise) {
        kaliHatDataPromise = (async () => {
            const storage = await getMusicStorage();
            const result = await storage.downloadAsText(KALI_HAT_DATA_FILE);

            if (result.ok && result.value) {
                try {
                    kaliHatData = JSON.parse(result.value);
                } catch (error) {
                    throw new Error(
                        "KaliHat data.json is invalid: " + error.message,
                    );
                }
            } else {
                kaliHatData = createDefaultKaliHatData();
            }

            if (!kaliHatData.guilds) kaliHatData.guilds = {};

            console.log("[KALIHATS] Data loaded.");
            return kaliHatData;
        })();
    }

    return kaliHatDataPromise;
}

function getKaliHatGuildData(guildId) {
    if (!kaliHatData.guilds[guildId]) {
        kaliHatData.guilds[guildId] = {
            channelId: null,
            activeSpawn: null,
            members: {},
            totalCaught: 0,
            totalByRarity: {},
        };
    }

    return kaliHatData.guilds[guildId];
}

async function saveKaliHatData() {
    const saveOperation = async () => {
        const snapshot = JSON.stringify(kaliHatData, null, 2);

        const storage = await getMusicStorage();
        const result = await storage.uploadFromText(
            KALI_HAT_DATA_FILE,
            snapshot,
        );

        if (!result.ok) {
            throw result.error || new Error("Could not save KaliHat data.");
        }
    };

    kaliHatSaveQueue = kaliHatSaveQueue.then(saveOperation, saveOperation);

    await kaliHatSaveQueue;
}

// ======================================
// KALIPASS + EXCLUSIVE CONTENT
// ======================================

const KALI_PASS_FILE = "kalipass/data.json";
const EXCLUSIVE_TRACKS = [
    "bad cat (billi eilsh cover).mp3",
    "Tension Down the Hallway.mp3",
];

const EXCLUSIVE_PHENIX_QUESTIONS = [
    {
        id: "ex1",
        question: "Why is Phenix always right?",
        answer: "Because even when Phenix is wrong, reality is clearly experiencing a technical issue.",
    },
    {
        id: "ex2",
        question: "How do I become a legend?",
        answer: "Step one: Be memorable. Step two: Stop asking a chatbot how to become memorable.",
    },
    {
        id: "ex3",
        question: "What is the meaning of life?",
        answer: "To find out why your Wi-Fi stops working exactly when you need it.",
    },
    {
        id: "ex4",
        question: "How do I defeat Phenix?",
        answer: "You don't. The tutorial is still loading.",
    },
    {
        id: "ex5",
        question: "Am I intelligent?",
        answer: "You bought this question for 40 KaliCoins. I'll let you decide.",
    },
    {
        id: "ex6",
        question: "How do I become famous on Discord?",
        answer: "Try sending fewer messages that start with 'guys'.",
    },
    {
        id: "ex7",
        question: "What happens if I uninstall Discord?",
        answer: "The world keeps spinning. Shocking, I know.",
    },
    {
        id: "ex8",
        question: "Is PhenixGPT better than ChatGPT?",
        answer: "Obviously. I have a hat collection economy. Checkmate.",
    },
    {
        id: "ex9",
        question: "How do I get more KaliCoins?",
        answer: "Catch KaliHats. It's literally your job now.",
    },
    {
        id: "ex10",
        question: "Can I become the KaliHat champion?",
        answer: "Yes. But first, perhaps catch a hat instead of asking questions.",
    },
    {
        id: "ex11",
        question: "What is the best programming language?",
        answer: "JavaScript. It lets you experience 47 different errors in one afternoon.",
    },
    {
        id: "ex12",
        question: "Why does my code not work?",
        answer: "Because you changed one character and somehow broke the entire universe.",
    },
    {
        id: "ex13",
        question: "What is PhenixGPT's secret?",
        answer: "A suspicious amount of confidence and absolutely no hesitation.",
    },
    {
        id: "ex14",
        question: "How do I win KaliPass?",
        answer: "Complete your quests. Revolutionary discovery.",
    },
    {
        id: "ex15",
        question: "Give me your final wisdom.",
        answer: "Never trust code that worked perfectly five minutes ago.",
    },
];

const KALI_PASS_QUESTS = [
    { type: "questions", target: 1, xp: 100, name: "Ask PhenixGPT once" },
    { type: "hats", target: 1, xp: 100, name: "Catch 1 KaliHat" },
    { type: "minutes", target: 5, xp: 100, name: "Listen for 5 minutes" },
    { type: "coins", target: 25, xp: 100, name: "Earn 25 KaliCoins" },
    { type: "hats", target: 3, xp: 100, name: "Catch 3 KaliHats" },
    { type: "questions", target: 3, xp: 200, name: "Ask PhenixGPT 3 times" },
    { type: "minutes", target: 15, xp: 200, name: "Listen for 15 minutes" },
    { type: "hats", target: 8, xp: 200, name: "Catch 8 KaliHats" },
    { type: "coins", target: 100, xp: 200, name: "Earn 100 KaliCoins" },
    { type: "rarity", target: 3, xp: 200, name: "Catch Silver or rarer" },
    { type: "questions", target: 8, xp: 350, name: "Ask PhenixGPT 8 times" },
    { type: "minutes", target: 30, xp: 350, name: "Listen for 30 minutes" },
    { type: "hats", target: 15, xp: 350, name: "Catch 15 KaliHats" },
    { type: "coins", target: 200, xp: 350, name: "Earn 200 KaliCoins" },
    { type: "rarity", target: 4, xp: 350, name: "Catch Gold or rarer" },
    { type: "minutes", target: 60, xp: 500, name: "Listen for 60 minutes" },
    { type: "questions", target: 15, xp: 500, name: "Ask PhenixGPT 15 times" },
    { type: "hats", target: 25, xp: 500, name: "Catch 25 KaliHats" },
    { type: "coins", target: 300, xp: 500, name: "Earn 300 KaliCoins" },
    { type: "rarity", target: 5, xp: 500, name: "Catch Platinum or Diamond" },
];

let kaliPassData = null;
let kaliPassSaveQueue = Promise.resolve();

async function getKaliPassData() {
    if (kaliPassData) return kaliPassData;

    const storage = await getMusicStorage();
    const result = await storage.downloadAsText(KALI_PASS_FILE);

    kaliPassData =
        result.ok && result.value ? JSON.parse(result.value) : { guilds: {} };

    if (!kaliPassData.guilds) kaliPassData.guilds = {};
    return kaliPassData;
}

async function saveKaliPassData() {
    const save = async () => {
        const storage = await getMusicStorage();
        const result = await storage.uploadFromText(
            KALI_PASS_FILE,
            JSON.stringify(kaliPassData, null, 2),
        );
        if (!result.ok) throw result.error;
    };

    kaliPassSaveQueue = kaliPassSaveQueue.then(save, save);
    await kaliPassSaveQueue;
}

function freshPassProgress(user) {
    return {
        totalXp: 0,
        availableXp: 0,
        questIndex: 0,
        stats: { questions: 0, hats: 0, minutes: 0, coins: 0, rarity: 0 },
        unlockedQuestions: user?.unlockedQuestions || [],
        unlockedTracks: user?.unlockedTracks || [],
    };
}

async function getKaliPassUser(guildId, userId) {
    await getKaliPassData();

    const guild = (kaliPassData.guilds[guildId] ||= {
        users: {},
        seasonStart: Date.now(),
    });

    if (Date.now() - guild.seasonStart >= 60 * 24 * 60 * 60 * 1000) {
        guild.seasonStart = Date.now();

        for (const [id, oldUser] of Object.entries(guild.users)) {
            guild.users[id] = freshPassProgress(oldUser);
        }
    }

    guild.users[userId] ||= freshPassProgress();
    await saveKaliPassData();

    return guild.users[userId];
}

async function addKaliPassProgress(
    guildId,
    userId,
    type,
    amount = 1,
    rarity = 0,
) {
    const user = await getKaliPassUser(guildId, userId);

    user.stats[type] = (user.stats[type] || 0) + amount;

    if (type === "rarity") {
        user.stats.rarity = Math.max(user.stats.rarity, rarity);
    }

    while (user.questIndex < KALI_PASS_QUESTS.length) {
        const quest = KALI_PASS_QUESTS[user.questIndex];

        if (user.stats[quest.type] < quest.target) break;

        user.totalXp += quest.xp;
        user.availableXp += quest.xp;
        user.questIndex++;
    }

    await saveKaliPassData();
}

function chooseKaliHat() {
    const roll = Math.random() * 100;
    let cumulative = 0;

    for (const [type, hat] of Object.entries(KALI_HATS)) {
        cumulative += hat.chance;

        if (roll < cumulative) return type;
    }

    return "wooden";
}

async function spawnKaliHat(guildId) {
    if (kaliHatSpawnLocks.has(guildId)) return;

    kaliHatSpawnLocks.add(guildId);

    try {
        await getKaliHatData();

        const guildData = getKaliHatGuildData(guildId);

        if (!guildData.channelId) return;

        const channel = await client.channels.fetch(guildData.channelId);

        if (!channel || !channel.isTextBased()) {
            throw new Error("KaliHat channel is unavailable.");
        }

        // Do not create another spawn if the previous one still exists.
        if (guildData.activeSpawn) {
            const existing = await channel.messages
                .fetch(guildData.activeSpawn.messageId)
                .catch(() => null);

            if (existing) return;

            guildData.activeSpawn = null;
            await saveKaliHatData();
        }

        const type = chooseKaliHat();
        const hat = KALI_HATS[type];
        const imagePath = await ensureKaliHatFile(type);

        const spawnMessage = await channel.send({
            content:
                `🎩 **A ${hat.rarity} KaliHat has appeared!**\n` +
                `Be the first to send **W KaliHat** to collect it!`,
            files: [
                {
                    attachment: imagePath,
                    name: `${type}.png`,
                },
            ],
        });

        guildData.activeSpawn = {
            type,
            messageId: spawnMessage.id,
            spawnedAt: Date.now(),
        };

        await saveKaliHatData();

        console.log(`[KALIHATS] Spawned ${hat.rarity} in guild ${guildId}.`);
    } catch (error) {
        console.error("[KALIHATS] Spawn error:", error);
    } finally {
        kaliHatSpawnLocks.delete(guildId);
    }
}

async function handleKaliHatMessage(message) {
    if (!message.guild || message.author.bot) return false;

    if (message.content.trim() !== "W KaliHat") return false;

    await getKaliHatData();

    const guildData = getKaliHatGuildData(message.guildId);

    if (message.channelId !== guildData.channelId) return false;

    if (!guildData.activeSpawn) {
        await message.reply("There is no active KaliHat to collect.");
        return true;
    }

    const guildId = message.guildId;

    if (kaliHatClaimLocks.has(guildId)) return true;

    kaliHatClaimLocks.add(guildId);

    try {
        // Recheck after acquiring the lock.
        const activeSpawn = guildData.activeSpawn;

        if (!activeSpawn) return true;

        const hat = KALI_HATS[activeSpawn.type];

        if (!hat) {
            throw new Error("Invalid active KaliHat type.");
        }

        const spawnMessage = await message.channel.messages
            .fetch(activeSpawn.messageId)
            .catch(() => null);

        if (!spawnMessage) {
            guildData.activeSpawn = null;
            await saveKaliHatData();
            await message.reply("That KaliHat is no longer available.");
            return true;
        }

        const userId = message.author.id;

        if (!guildData.members[userId]) {
            guildData.members[userId] = {
                coins: 0,
                hats: {},
            };
        }

        const memberData = guildData.members[userId];

        memberData.hats[activeSpawn.type] =
            (memberData.hats[activeSpawn.type] || 0) + 1;

        memberData.coins += hat.reward;

        await addKaliPassProgress(guildId, userId, "hats");
        await addKaliPassProgress(guildId, userId, "coins", hat.reward);

        const rarityLevels = {
            wooden: 1,
            stone: 2,
            bronze: 2,
            silver: 3,
            gold: 4,
            platinum: 5,
            diamond: 6,
        };

        await addKaliPassProgress(
            guildId,
            userId,
            "rarity",
            0,
            rarityLevels[activeSpawn.type],
        );

        guildData.totalCaught += 1;
        guildData.totalByRarity[activeSpawn.type] =
            (guildData.totalByRarity[activeSpawn.type] || 0) + 1;

        guildData.activeSpawn = null;

        // Save before announcing the reward.
        await saveKaliHatData();

        await spawnMessage.delete().catch(() => {});

        await message.channel.send({
            content:
                `<@${userId}> got a new **${hat.rarity} KaliHat**!\n\n` +
                `You caught until now **${memberData.hats[activeSpawn.type]}** KaliHats of that type!\n\n` +
                `You received **${hat.reward} KaliCoins** for this!`,
            allowedMentions: { users: [userId] },
        });

        console.log(`[KALIHATS] ${userId} collected ${activeSpawn.type}.`);

        // Immediately spawn the next KaliHat.
        await spawnKaliHat(guildId);
    } catch (error) {
        console.error("[KALIHATS] Claim error:", error);

        await message
            .reply(
                "There was an error collecting this KaliHat. Please contact an administrator.",
            )
            .catch(() => {});
    } finally {
        kaliHatClaimLocks.delete(guildId);
    }

    return true;
}

async function handleKaliHatInteraction(interaction) {
    if (!interaction.isChatInputCommand()) return false;

    const name = interaction.commandName;

    const kaliHatCommands = [
        "kalihat-setup",
        "kalihat-collection",
        "kalihat-inventory",
        "kalicoins",
        "kalihat-stats",
    ];

    if (!kaliHatCommands.includes(name)) return false;

    if (!interaction.guildId) {
        await interaction.reply({
            content: "KaliHats can only be used inside a server.",
            ephemeral: true,
        });
        return true;
    }

    try {
        await getKaliHatData();

        const guildData = getKaliHatGuildData(interaction.guildId);

        // ======================================
        // KALIHAT SETUP
        // ======================================

        if (name === "kalihat-setup") {
            if (
                !interaction.memberPermissions?.has(
                    PermissionFlagsBits.Administrator,
                )
            ) {
                await interaction.reply({
                    content: "Only administrators can configure KaliHats.",
                    ephemeral: true,
                });
                return true;
            }

            const channel = interaction.options.getChannel("channel");

            if (!channel || channel.type !== ChannelType.GuildText) {
                await interaction.reply({
                    content: "Please select a valid text channel.",
                    ephemeral: true,
                });
                return true;
            }

            const permissions = channel.permissionsFor(client.user);

            const requiredPermissions = [
                PermissionFlagsBits.ViewChannel,
                PermissionFlagsBits.SendMessages,
                PermissionFlagsBits.AttachFiles,
                PermissionFlagsBits.ReadMessageHistory,
            ];

            if (
                !permissions ||
                !requiredPermissions.every((permission) =>
                    permissions.has(permission),
                )
            ) {
                await interaction.reply({
                    content:
                        "I need View Channel, Send Messages, Attach Files and Read Message History permissions in that channel.",
                    ephemeral: true,
                });
                return true;
            }

            // Remove the previous spawn if the channel is changing.
            if (guildData.activeSpawn) {
                const oldChannel = await client.channels
                    .fetch(guildData.channelId)
                    .catch(() => null);

                if (oldChannel?.isTextBased()) {
                    const oldMessage = await oldChannel.messages
                        .fetch(guildData.activeSpawn.messageId)
                        .catch(() => null);

                    if (oldMessage) {
                        await oldMessage.delete().catch(() => {});
                    }
                }
            }

            guildData.channelId = channel.id;
            guildData.activeSpawn = null;

            await saveKaliHatData();

            await interaction.reply({
                content:
                    `KaliHats channel configured successfully: ${channel}\n` +
                    "A new KaliHat will appear shortly.",
                ephemeral: true,
            });

            await spawnKaliHat(interaction.guildId);

            return true;
        }

        // ======================================
        // MEMBER DATA
        // ======================================

        const userId = interaction.user.id;

        const memberData = guildData.members[userId] || {
            coins: 0,
            hats: {},
        };

        // ======================================
        // KALIHAT INVENTORY
        // ======================================

        if (name === "kalihat-inventory") {
            const lines = Object.entries(KALI_HATS).map(([type, hat]) => {
                const amount = memberData.hats[type] || 0;

                return `**${hat.rarity}:** ${amount}`;
            });

            await interaction.reply({
                content:
                    `🎩 **${interaction.user.username}'s KaliHat Inventory**\n\n` +
                    lines.join("\n") +
                    `\n\n**Total KaliHats:** ${Object.values(
                        memberData.hats,
                    ).reduce((sum, amount) => sum + amount, 0)}\n` +
                    `**KaliCoins:** ${memberData.coins}`,
                ephemeral: true,
            });

            return true;
        }

        // ======================================
        // KALICOINS
        // ======================================

        if (name === "kalicoins") {
            await getKaliHatData();

            const currentGuildData = getKaliHatGuildData(interaction.guildId);

            const currentMemberData = currentGuildData.members[
                interaction.user.id
            ] || {
                coins: 0,
                hats: {},
            };

            console.log(
                `[KALICOINS] User ${interaction.user.id}: ${currentMemberData.coins}`,
            );

            await interaction.reply({
                content:
                    `🪙 **${interaction.user.username}'s KaliCoins**\n\n` +
                    `Balance: **${currentMemberData.coins} KaliCoins**`,
                ephemeral: true,
            });

            return true;
        }

        // ======================================
        // KALIHAT COLLECTION
        // ======================================

        if (name === "kalihat-collection") {
            const lines = Object.entries(KALI_HATS).map(([type, hat]) => {
                const amount = guildData.totalByRarity[type] || 0;

                return `**${hat.rarity}:** ${amount}`;
            });

            await interaction.reply({
                content:
                    "🎩 **Server KaliHat Collection**\n\n" +
                    lines.join("\n") +
                    `\n\n**Total KaliHats collected:** ${guildData.totalCaught}`,
                ephemeral: true,
            });

            return true;
        }

        // ======================================
        // KALIHAT STATS
        // ======================================

        if (name === "kalihat-stats") {
            const memberCount = Object.keys(guildData.members).length;

            const lines = Object.entries(KALI_HATS).map(([type, hat]) => {
                const amount = guildData.totalByRarity[type] || 0;

                return `**${hat.rarity}:** ${amount}`;
            });

            const activeHat = guildData.activeSpawn
                ? KALI_HATS[guildData.activeSpawn.type]?.rarity || "Unknown"
                : "None";

            await interaction.reply({
                content:
                    "📊 **KaliHats Server Statistics**\n\n" +
                    `**Configured channel:** ${
                        guildData.channelId
                            ? `<#${guildData.channelId}>`
                            : "Not configured"
                    }\n` +
                    `**Active KaliHat:** ${activeHat}\n` +
                    `**Participating members:** ${memberCount}\n` +
                    `**Total collected:** ${guildData.totalCaught}\n\n` +
                    "**Collection by rarity:**\n" +
                    lines.join("\n"),
                ephemeral: true,
            });

            return true;
        }
    } catch (error) {
        console.error("[KALIHATS] Interaction error:", error);

        const response = {
            content:
                "An error occurred while processing this KaliHats command.",
            ephemeral: true,
        };

        if (interaction.replied || interaction.deferred) {
            await interaction.followUp(response).catch(() => {});
        } else {
            await interaction.reply(response).catch(() => {});
        }

        return true;
    }

    return false;
}

function getMusicState(guildId) {
    return musicPlayers.get(guildId) || null;
}

async function playNextTrack(guildId) {
    const state = getMusicState(guildId);
    if (!state || state.loading || state.manualStop) return;

    if (!state.queue.length) {
        state.currentTrack = null;
        return;
    }

    const nextTrack = state.queue.shift();
    const generation = state.generation;

    state.loading = true;

    try {
        const filePath = await ensureMusicFile(nextTrack);
        // The player may have been stopped, skipped, or replaced while the file downloaded.
        if (
            musicPlayers.get(guildId) !== state ||
            state.manualStop ||
            generation !== state.generation
        )
            return;
        const resource = createAudioResource(filePath, {
            inputType: StreamType.Arbitrary,
        });
        state.player.play(resource);
        console.log(`[MUSIC] Playing in guild ${guildId}: ${nextTrack}`);
    } catch (error) {
        console.error(`[MUSIC] Could not play ${nextTrack}:`, error);
        state.currentTrack = null;
        if (state.textChannelId) {
            const channel = await client.channels
                .fetch(state.textChannelId)
                .catch(() => null);
            if (channel?.isTextBased()) {
                await channel
                    .send(
                        `❌ Could not play **${nextTrack}**. Skipping to the next track.`,
                    )
                    .catch(() => {});
            }
        }
    } finally {
        state.loading = false;
        if (
            musicPlayers.get(guildId) === state &&
            state.player.state.status === AudioPlayerStatus.Idle &&
            state.queue.length
        ) {
            void playNextTrack(guildId);
        }
    }
}

function createGuildMusicState(guild, voiceChannel, textChannelId) {
    const player = createAudioPlayer({
        behaviors: { noSubscriber: NoSubscriberBehavior.Stop },
    });
    const connection = joinVoiceChannel({
        channelId: voiceChannel.id,
        guildId: guild.id,
        adapterCreator: guild.voiceAdapterCreator,
        selfDeaf: true,
    });
    connection.on("stateChange", (oldState, newState) => {
        console.log(
            `[MUSIC] Voice state: ${oldState.status} -> ${newState.status}`,
        );
    });
    const state = {
        connection,
        player,
        channelId: voiceChannel.id,
        queue: [],
        currentTrack: null,
        loading: false,
        manualStop: false,
        generation: 0,
        textChannelId,
    };

    connection.subscribe(player);
    player.on(AudioPlayerStatus.Idle, () => {
        if (state.manualStop) {
            state.manualStop = false;
            state.currentTrack = null;
            return;
        }
        state.currentTrack = null;
        void playNextTrack(guild.id);
    });
    player.on("error", (error) => {
        console.error(`[MUSIC] Player error in guild ${guild.id}:`, error);
        state.currentTrack = null;
        if (state.player.state.status !== AudioPlayerStatus.Idle)
            state.player.stop(true);
    });
    connection.on("error", (error) =>
        console.error(`[MUSIC] Voice connection error in ${guild.id}:`, error),
    );
    connection.on(VoiceConnectionStatus.Disconnected, async () => {
        try {
            await Promise.race([
                entersState(
                    connection,
                    VoiceConnectionStatus.Signalling,
                    5_000,
                ),
                entersState(
                    connection,
                    VoiceConnectionStatus.Connecting,
                    5_000,
                ),
            ]);
        } catch (_) {
            if (musicPlayers.get(guild.id) === state) {
                musicPlayers.delete(guild.id);
                connection.destroy();
            }
        }
    });
    musicPlayers.set(guild.id, state);
    return state;
}

function musicTrackLabel(track) {
    return track.replace(/\.mp3$/i, "");
}

async function musicReply(interaction, content, ephemeral = true) {
    if (interaction.deferred) {
        return interaction.editReply({ content });
    }

    if (interaction.replied) {
        return interaction.followUp({ content, ephemeral });
    }

    return interaction.reply({ content, ephemeral });
}

async function handleMusicCommand(interaction) {
    const name = interaction.commandName;
    const musicCommandNames = [
        "join",
        "play",
        "pause",
        "resume",
        "skip",
        "stop",
        "playlist",
        "queue",
        "nowplaying",
    ];
    if (!musicCommandNames.includes(name)) return false;
    // Acknowledge the interaction before any slow operation.

    await interaction.deferReply({ ephemeral: true });
    if (!interaction.guild || !interaction.member) {
        await musicReply(
            interaction,
            "This music command can only be used in a server.",
        );
        return true;
    }

    const member = await interaction.guild.members.fetch(interaction.user.id);
    const memberVoice = member.voice.channel;

    if (!memberVoice) {
        await musicReply(interaction, "You are not in a voice chat.");
        return true;
    }

    if (name === "join") {
        let existing = getMusicState(interaction.guildId);
        if (
            existing &&
            existing.channelId === memberVoice.id &&
            existing.connection.state.status !== VoiceConnectionStatus.Destroyed
        ) {
            await musicReply(
                interaction,
                `Already connected to **${memberVoice.name}**.`,
            );
            return true;
        }
        if (existing) {
            existing.player.stop(true);
            existing.connection.destroy();
            musicPlayers.delete(interaction.guildId);
        }
        try {
            const state = createGuildMusicState(
                interaction.guild,
                memberVoice,
                interaction.channelId,
            );
            await entersState(
                state.connection,
                VoiceConnectionStatus.Ready,
                20_000,
            );
            await musicReply(
                interaction,
                `🎵 Joined **${memberVoice.name}**. Use /play to choose a track.`,
            );
        } catch (error) {
            console.error("[MUSIC] Join failed:", error);
            console.log(
                "[MUSIC] Connection state at failure:",
                getMusicState(interaction.guildId)?.connection.state,
            );
            const state = getMusicState(interaction.guildId);
            if (state) {
                state.connection.destroy();
                musicPlayers.delete(interaction.guildId);
            }
            await musicReply(
                interaction,
                "❌ I could not join that voice channel.",
            );
        }
        return true;
    }

    const state = getMusicState(interaction.guildId);
    if (
        !state ||
        state.connection.state.status === VoiceConnectionStatus.Destroyed
    ) {
        await musicReply(
            interaction,
            "Use /join to invite the bot in the current voice channel.",
        );
        return true;
    }
    if (memberVoice.id !== state.channelId) {
        await musicReply(
            interaction,
            "You must be in the same voice channel as the bot to control music.",
        );
        return true;
    }
    state.textChannelId = interaction.channelId;

    if (name === "play") {
        const selectedTrack = interaction.options.getString("song", true);
        if (!musicTracks.includes(selectedTrack)) {
            await musicReply(
                interaction,
                "❌ That track is not in the playlist.",
            );
            return true;
        }
        if (EXCLUSIVE_TRACKS.includes(selectedTrack)) {
            const passUser = await getKaliPassUser(
                interaction.guildId,
                interaction.user.id,
            );

            if (!passUser.unlockedTracks.includes(selectedTrack)) {
                await musicReply(
                    interaction,
                    "🔒 You must purchase this exclusive track using /suno-shop.",
                );
                return true;
            }
        }
        state.manualStop = false;
        state.queue.push(selectedTrack);
        const wasIdle =
            state.player.state.status === AudioPlayerStatus.Idle &&
            !state.loading &&
            !state.currentTrack;
        if (wasIdle) void playNextTrack(interaction.guildId);
        await musicReply(
            interaction,
            wasIdle
                ? `▶️ Starting **${musicTrackLabel(selectedTrack)}**.`
                : `➕ Added **${musicTrackLabel(selectedTrack)}** to the queue. Position: **${state.queue.length}**.`,
        );
        return true;
    }

    if (name === "pause") {
        if (
            state.player.state.status !== AudioPlayerStatus.Playing ||
            !state.player.pause()
        ) {
            await musicReply(interaction, "Nothing is currently playing.");
        } else await musicReply(interaction, "⏸️ Playback paused.");
        return true;
    }

    if (name === "resume") {
        if (
            state.player.state.status !== AudioPlayerStatus.Paused ||
            !state.player.unpause()
        ) {
            await musicReply(interaction, "Playback is not paused.");
        } else await musicReply(interaction, "▶️ Playback resumed.");
        return true;
    }

    if (name === "skip") {
        if (
            !state.currentTrack ||
            state.player.state.status === AudioPlayerStatus.Idle
        ) {
            await musicReply(interaction, "There is no track to skip.");
        } else {
            if (state.loading) state.generation += 1;
            state.manualStop = false;
            state.player.stop(true);
            if (
                state.player.state.status === AudioPlayerStatus.Idle &&
                !state.loading
            ) {
                state.currentTrack = null;
                void playNextTrack(interaction.guildId);
            }
            await musicReply(interaction, "⏭️ Skipped the current track.");
        }
        return true;
    }

    if (name === "stop") {
        state.queue = [];
        state.generation += 1;
        state.manualStop = true;
        state.currentTrack = null;
        state.player.stop(true);
        await musicReply(
            interaction,
            "⏹️ Playback stopped and the queue was cleared. I am staying in the voice channel.",
        );
        return true;
    }

    if (name === "playlist") {
        const list = musicTracks
            .map(
                (track, index) => `${index + 1}. **${musicTrackLabel(track)}**`,
            )
            .join("\n");
        await musicReply(interaction, `🎵 **KALI MUSIC LIBRARY**\n${list}`);
        return true;
    }

    if (name === "queue") {
        const current = state.currentTrack
            ? `**Now playing:** ${musicTrackLabel(state.currentTrack)}\n`
            : "**Now playing:** Nothing\n";
        const waiting = state.queue.length
            ? state.queue
                  .map(
                      (track, index) =>
                          `${index + 1}. ${musicTrackLabel(track)}`,
                  )
                  .join("\n")
            : "The queue is empty.";
        await musicReply(
            interaction,
            `🎶 **MUSIC QUEUE**\n${current}\n**Up next:**\n${waiting}`,
        );
        return true;
    }

    if (name === "nowplaying") {
        await musicReply(
            interaction,
            state.currentTrack
                ? `🎧 **Now playing:** ${musicTrackLabel(state.currentTrack)}`
                : "Nothing is currently playing.",
        );
        return true;
    }

    return true;
}

// ======================================
// SLASH COMMANDS
// ======================================

const slashCommands = [
    new SlashCommandBuilder()
        .setName("debug")
        .setDescription("Show bot debugging information"),

    new SlashCommandBuilder()
        .setName("help")
        .setDescription("Show help and available commands"),

    new SlashCommandBuilder()
        .setName("use")
        .setDescription("Use one of the bot's commands")
        .addStringOption((option) =>
            option
                .setName("command")
                .setDescription("Choose a command")
                .setRequired(true)
                .setAutocomplete(true),
        ),

    new SlashCommandBuilder()
        .setName("phenixgpt")
        .setDescription(
            "Ask the best artificial Phenix-telligence on the planet",
        )
        .addStringOption((option) =>
            option
                .setName("question")
                .setDescription("Choose a question for PhenixGPT")
                .setRequired(true)
                .setAutocomplete(true),
        ),

    new SlashCommandBuilder()
        .setName("playerfinishkahoot")
        .setDescription("Confirm a player finished B5 Kahoot (owner only)")
        .addUserOption((o) =>
            o
                .setName("player")
                .setDescription("Player who finished Kahoot")
                .setRequired(true),
        ),

    new SlashCommandBuilder()
        .setName("join")
        .setDescription("Join your current voice channel"),

    new SlashCommandBuilder()
        .setName("play")
        .setDescription("Play a track or add it to the music queue")
        .addStringOption((option) =>
            option
                .setName("song")
                .setDescription("Choose a track")
                .setRequired(true)
                .setAutocomplete(true),
        ),

    new SlashCommandBuilder()
        .setName("pause")
        .setDescription("Pause music playback"),

    new SlashCommandBuilder()
        .setName("resume")
        .setDescription("Resume music playback"),

    new SlashCommandBuilder()
        .setName("skip")
        .setDescription("Skip the current track"),

    new SlashCommandBuilder()
        .setName("stop")
        .setDescription("Stop playback and clear the queue"),

    new SlashCommandBuilder()
        .setName("playlist")
        .setDescription("Show all available music tracks"),

    new SlashCommandBuilder()
        .setName("queue")
        .setDescription("Show the current music queue"),

    new SlashCommandBuilder()
        .setName("nowplaying")
        .setDescription("Show the currently playing track"),

    new SlashCommandBuilder()
        .setName("updates")
        .setDescription(
            "Show the What's New section and which features have been added",
        ),

    // ======================================
    // KALIHATS COMMANDS
    // ======================================

    new SlashCommandBuilder()
        .setName("kalihat-setup")
        .setDescription("Configure the KaliHat spawn channel")
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addChannelOption((option) =>
            option
                .setName("channel")
                .setDescription("Channel where KaliHats will spawn")
                .addChannelTypes(ChannelType.GuildText)
                .setRequired(true),
        ),

    new SlashCommandBuilder()
        .setName("kalihat-collection")
        .setDescription("Show the KaliHat collection statistics"),

    new SlashCommandBuilder()
        .setName("kalihat-inventory")
        .setDescription("Show your personal KaliHat collection"),

    new SlashCommandBuilder()
        .setName("kalicoins")
        .setDescription("Show your KaliCoins balance"),

    new SlashCommandBuilder()
        .setName("kalihat-stats")
        .setDescription("Show KaliHat statistics for this server"),

    new SlashCommandBuilder()
        .setName("kalipass")
        .setDescription("View and manage your KaliPass")
        .addSubcommand((s) =>
            s.setName("status").setDescription("View your KaliPass progress"),
        )
        .addSubcommand((s) =>
            s.setName("convert").setDescription("Convert XP into KaliCoins"),
        )
        .addSubcommand((s) =>
            s
                .setName("nuke")
                .setDescription("Reset KaliPass progress for this server")
                .addBooleanOption((o) =>
                    o
                        .setName("confirm")
                        .setDescription("Confirm the reset")
                        .setRequired(true),
                ),
        ),

    new SlashCommandBuilder()
        .setName("phenixgpt-exclusive")
        .setDescription("Purchase an exclusive PhenixGPT question")
        .addStringOption((o) =>
            o
                .setName("question")
                .setDescription("Choose a question")
                .setRequired(true)
                .addChoices(
                    ...EXCLUSIVE_PHENIX_QUESTIONS.map((q) => ({
                        name: q.question.slice(0, 100),
                        value: q.id,
                    })),
                ),
        ),

    new SlashCommandBuilder()
        .setName("suno-shop")
        .setDescription("Purchase an exclusive Suno track")
        .addStringOption((o) =>
            o
                .setName("track")
                .setDescription("Choose a track")
                .setRequired(true)
                .addChoices(
                    ...EXCLUSIVE_TRACKS.map((t) => ({
                        name: t.replace(".mp3", ""),
                        value: t,
                    })),
                ),
        ),
];

// ======================================
// REGISTER SLASH COMMANDS
// ======================================

async function registerSlashCommands() {
    if (!process.env.DISCORD_CLIENT_ID) {
        throw new Error("DISCORD_CLIENT_ID is missing!");
    }

    if (!process.env.DISCORD_TOKEN) {
        throw new Error("DISCORD_TOKEN is missing!");
    }

    try {
        console.log("Registering global slash commands...");

        const rest = new REST({ version: "10" }).setToken(
            process.env.DISCORD_TOKEN,
        );

        await rest.put(
            Routes.applicationCommands(process.env.DISCORD_CLIENT_ID),
            {
                body: slashCommands.map((command) => command.toJSON()),
            },
        );

        const registeredCommands = await rest.get(
            Routes.applicationCommands(process.env.DISCORD_CLIENT_ID),
        );

        console.log(
            "[SLASH COMMANDS] Registered names:",
            registeredCommands.map((command) => command.name).join(", "),
        );

        console.log(
            `Successfully registered ${slashCommands.length} global slash commands.`,
        );
    } catch (error) {
        console.error("Failed to register global slash commands:", error);
        throw error;
    }
}

// ======================================
// ESCAPE ROOM - SECONDARY SERVER ONLY
// ======================================

const ESCAPE = {
    guildId: "1534261882867810576",
    ownerId: "1505883773001138227",
    startChannelId: "1534274258279338085",
    triggerMessageId: "1534515581666201650",
    startRoleId: "1534274548772376626",
    voiceId: "1560297613922664478",
    completedRoleId: "1534274716271906977",
    rooms: {
        A1: {
            channelId: "1534279427544977510",
            roleId: "1534275136205750334",
            answer: "Baldcoin",
            next: "A3",
            insensitive: true,
        },
        A2: {
            channelId: "1534279556481941614",
            roleId: "1534275255797813248",
            answer: "B",
            next: "A3",
        },
        A3: {
            channelId: "1534279716880515092",
            roleId: "1534275425914847366",
            answer: "A",
            choices: ["B2", "B3"],
        },
        B2: {
            channelId: "1534279942303645836",
            roleId: "1534275973711921261",
            trap: true,
        },
        B3: {
            channelId: "1534280100181315705",
            roleId: "1534276084462256159",
            answer: "C",
            next: "B5",
        },
        B5: {
            channelId: "1534280186185650306",
            roleId: "1534276264263811273",
            kahoot: true,
        },
        B6: {
            channelId: "1534280268792463360",
            roleId: "1534276465254994072",
            answer: "D",
            next: "C4",
        },
        B7: {
            channelId: "1534280479086346300",
            roleId: "1534276675473379469",
            answer: "A, B, B, A, A, B, B",
            next: "C4",
        },
        C4: {
            channelId: "1534280570241290291",
            roleId: "1534277129095614588",
            answer: "2",
            choices: ["C6", "C7"],
        },
        C6: {
            channelId: "1534277234070782047",
            roleId: "1534280688050901003",
            trap: true,
        },
        C7: {
            channelId: "1560294373361586326",
            roleId: "1534277437654040646",
            answer: "C",
            next: "C9",
        },
        C9: {
            channelId: "1534280844041257111",
            roleId: "1534277630935957614",
            answer: "18",
            next: "FINAL",
        },
        FINAL: {
            channelId: "1534280909887377428",
            roleId: "1534277806572441672",
            answer: "G11, H12, I13, J14, K15, L16",
            complete: true,
        },
    },
};

// Active sessions are in memory; restarting the bot resets them.
const escapeSessions = new Map();
const escapeBusy = new Set();
const escapeFinishedKahoot = new Set();

function escapeButtons(userId, choices) {
    return [
        new ActionRowBuilder().addComponents(
            choices.map((name, i) =>
                new ButtonBuilder()
                    .setCustomId(`escape:${userId}:${name}`)
                    .setLabel(name)
                    .setStyle(i ? ButtonStyle.Secondary : ButtonStyle.Primary),
            ),
        ),
    ];
}

async function escapeChoicePrompt(channel, userId, choices) {
    await channel.send({
        content: `<@${userId}> **Choose your next room. Choose carefully...**`,
        components: escapeButtons(userId, choices),
        allowedMentions: { users: [userId] },
    });
}

async function escapeEnter(guild, userId, name, previousThreadId) {
    const room = ESCAPE.rooms[name];
    if (!room) throw new Error(`Unknown room ${name}`);

    const member = await guild.members.fetch(userId);
    const channel = await guild.channels.fetch(room.channelId);

    if (!channel || channel.type !== ChannelType.GuildText) {
        throw new Error(
            `${name} must be a text channel supporting private threads`,
        );
    }

    await member.roles.add(room.roleId, `Escape Room ${name}`);

    let thread;
    try {
        thread = await channel.threads.create({
            name: `${name}-${userId}`,
            type: ChannelType.PrivateThread,
            invitable: false,
            reason: `Escape Room ${name}`,
        });

        await thread.members.add(userId);

        await thread.send({
            content: room.trap
                ? `<@${userId}> **${name} — trap room.** Follow the organizer's instructions.`
                : room.kahoot
                  ? `<@${userId}> **B5 — Kahoot!** Join <#${ESCAPE.voiceId}> and wait for the organizer to confirm your completion.`
                  : `<@${userId}> **${name}** — Send your answer in this thread.`,
            allowedMentions: { users: [userId] },
        });
    } catch (e) {
        if (thread) await thread.delete().catch(() => {});
        await member.roles.remove(room.roleId).catch(() => {});
        throw e;
    }

    const previous = escapeSessions.get(userId);
    escapeSessions.set(userId, {
        room: name,
        threadId: thread.id,
        stage: "room",
    });

    if (previousThreadId) {
        const old = await guild.channels
            .fetch(previousThreadId)
            .catch(() => null);
        if (old)
            await old
                .delete("Escape Room moved to next room")
                .catch(console.error);
    }

    if (previous?.room && ESCAPE.rooms[previous.room]) {
        await member.roles
            .remove(ESCAPE.rooms[previous.room].roleId)
            .catch(console.error);
    }

    await member.roles.remove(ESCAPE.startRoleId).catch(() => {});
    return thread;
}

client.on("messageReactionAdd", async (reaction, user) => {
    if (user.bot) return;

    try {
        if (reaction.partial) await reaction.fetch();
        if (reaction.message.partial) await reaction.message.fetch();

        const message = reaction.message;

        if (
            message.guildId !== ESCAPE.guildId ||
            message.channelId !== ESCAPE.startChannelId ||
            message.id !== ESCAPE.triggerMessageId ||
            reaction.emoji.name !== "🔐"
        )
            return;

        if (escapeSessions.has(user.id) || escapeBusy.has(user.id)) return;

        escapeBusy.add(user.id);

        try {
            const member = await message.guild.members.fetch(user.id);

            if (
                !member.roles.cache.has(ESCAPE.startRoleId) ||
                member.roles.cache.has(ESCAPE.completedRoleId)
            )
                return;

            const channel = await message.guild.channels.fetch(
                ESCAPE.startChannelId,
            );

            const thread = await channel.threads.create({
                name: `start-${user.id}`,
                type: ChannelType.PrivateThread,
                invitable: false,
            });

            try {
                await thread.members.add(user.id);
                escapeSessions.set(user.id, {
                    stage: "start",
                    threadId: thread.id,
                });
                await escapeChoicePrompt(thread, user.id, ["A1", "A2"]);
            } catch (e) {
                escapeSessions.delete(user.id);
                await thread.delete().catch(() => {});
                throw e;
            }
        } finally {
            escapeBusy.delete(user.id);
        }
    } catch (e) {
        console.error("Escape start:", e);
    }
});

async function handleEscapeButton(interaction) {
    const match = /^escape:(\d+):(A1|A2|B2|B3|B6|B7|C6|C7)$/.exec(
        interaction.customId,
    );
    if (!match || interaction.guildId !== ESCAPE.guildId) return;

    const [, userId, choice] = match;

    if (interaction.user.id !== userId) {
        return interaction.reply({
            content: "This choice belongs to another player.",
            ephemeral: true,
        });
    }

    if (escapeBusy.has(userId)) {
        return interaction.reply({
            content: "Please wait...",
            ephemeral: true,
        });
    }

    const session = escapeSessions.get(userId);

    const allowed =
        session?.stage === "start" && session.threadId === interaction.channelId
            ? ["A1", "A2"]
            : session?.stage === "choice" &&
                session.threadId === interaction.channelId
              ? ESCAPE.rooms[session.room].choices
              : session?.stage === "kahootChoice" &&
                  interaction.channelId === ESCAPE.voiceId &&
                  escapeFinishedKahoot.has(userId)
                ? ["B6", "B7"]
                : [];

    if (!allowed?.includes(choice)) {
        return interaction.reply({
            content: "This selection is no longer active.",
            ephemeral: true,
        });
    }

    escapeBusy.add(userId);
    await interaction.deferReply({ ephemeral: true });

    try {
        await escapeEnter(interaction.guild, userId, choice, session.threadId);

        if (session.stage === "kahootChoice") {
            escapeFinishedKahoot.delete(userId);
        }

        await interaction.message.edit({ components: [] }).catch(() => {});

        await interaction.editReply(
            `Unlocked **${choice}**. Find your private thread in <#${ESCAPE.rooms[choice].channelId}>.`,
        );
    } catch (e) {
        console.error("Escape choice:", e);
        await interaction.editReply(
            "Could not open the room. Check bot permissions and contact the organizer.",
        );
    } finally {
        escapeBusy.delete(userId);
    }
}

async function handleEscapeAnswer(message) {
    if (message.guildId !== ESCAPE.guildId || message.author.bot) return false;

    const userId = message.author.id;
    const session = escapeSessions.get(userId);

    if (
        !session ||
        session.stage !== "room" ||
        session.threadId !== message.channelId
    ) {
        return false;
    }

    const room = ESCAPE.rooms[session.room];

    if (room.trap || room.kahoot) return true;

    const answer = message.content.trim();
    const correct = room.insensitive
        ? answer.toLowerCase() === room.answer.toLowerCase()
        : answer === room.answer;

    if (!correct) {
        await message.reply("❌ Incorrect answer. Try again.");
        return true;
    }

    if (escapeBusy.has(userId)) return true;

    escapeBusy.add(userId);

    try {
        if (room.complete) {
            const member = await message.guild.members.fetch(userId);

            await member.roles.add(
                ESCAPE.completedRoleId,
                "Escape Room completed",
            );
            await message.reply(
                "🏆 Congratulations! Escape Room completed. You unlocked #completed!",
            );

            escapeSessions.delete(userId);
            await member.roles.remove(room.roleId).catch(() => {});
            await message.channel
                .delete("Escape Room completed")
                .catch(console.error);
        } else if (room.choices) {
            session.stage = "choice";
            await message.reply("✅ Correct!");
            await escapeChoicePrompt(message.channel, userId, room.choices);
        } else if (room.next) {
            await escapeEnter(
                message.guild,
                userId,
                room.next,
                session.threadId,
            );
        }
    } catch (e) {
        console.error("Escape answer:", e);
        await message
            .reply("Could not advance. Contact the organizer.")
            .catch(() => {});
    } finally {
        escapeBusy.delete(userId);
    }

    return true;
}

async function handleKahoot(interaction) {
    if (
        interaction.guildId !== ESCAPE.guildId ||
        interaction.user.id !== ESCAPE.ownerId
    ) {
        return interaction.reply({
            content: "Only the event organizer can use this command.",
            ephemeral: true,
        });
    }

    const player = interaction.options.getUser("player", true);
    const session = escapeSessions.get(player.id);

    if (!session || session.room !== "B5" || session.stage !== "room") {
        return interaction.reply({
            content: "This player is not currently in B5.",
            ephemeral: true,
        });
    }

    const member = await interaction.guild.members.fetch(player.id);

    if (member.voice.channelId !== ESCAPE.voiceId) {
        return interaction.reply({
            content: "Player must be connected to the B5 voice channel.",
            ephemeral: true,
        });
    }

    if (escapeFinishedKahoot.has(player.id)) {
        return interaction.reply({
            content:
                "Already confirmed. The player can use the existing buttons.",
            ephemeral: true,
        });
    }

    const voice = await interaction.guild.channels.fetch(ESCAPE.voiceId);

    if (!voice || !voice.isTextBased()) {
        return interaction.reply({
            content: "The voice channel chat is unavailable to the bot.",
            ephemeral: true,
        });
    }

    await interaction.deferReply({ ephemeral: true });

    try {
        await escapeChoicePrompt(voice, player.id, ["B6", "B7"]);
        escapeFinishedKahoot.add(player.id);
        session.stage = "kahootChoice";

        await interaction.editReply(
            `Kahoot confirmed for <@${player.id}>. B6/B7 buttons posted in the voice channel chat.`,
        );
    } catch (e) {
        console.error("Kahoot:", e);
        await interaction.editReply(
            "Could not post buttons in voice chat. Check Send Messages permissions.",
        );
    }
}

// ======================================
// SLASH COMMAND INTERACTIONS
// ======================================

client.on("interactionCreate", async (interaction) => {
    if (interaction.isButton() && interaction.customId.startsWith("escape:")) {
        await handleEscapeButton(interaction);
        return;
    }

    if (
        interaction.isChatInputCommand() &&
        interaction.commandName === "playerfinishkahoot"
    ) {
        await handleKahoot(interaction);
        return;
    }

    if (interaction.isAutocomplete()) {
        try {
            if (interaction.commandName === "use") {
                const focusedValue = interaction.options
                    .getFocused()
                    .toLowerCase();

                const matches = Object.keys(commands)
                    .filter((command) =>
                        command.toLowerCase().includes(focusedValue),
                    )
                    .slice(0, 25);

                await interaction.respond(
                    matches.map((command) => ({
                        name: command.slice(0, 100),
                        value: command.slice(0, 100),
                    })),
                );

                return;
            }

            if (interaction.commandName === "phenixgpt") {
                const focusedValue = interaction.options
                    .getFocused()
                    .toLowerCase();

                const matches = phenixGPTQuestions
                    .filter((item) =>
                        item.question.toLowerCase().includes(focusedValue),
                    )
                    .slice(0, 25);

                await interaction.respond(
                    matches.map((item) => ({
                        name: item.question.slice(0, 100),
                        value: item.id,
                    })),
                );

                return;
            }

            if (interaction.commandName === "play") {
                const focusedValue = interaction.options
                    .getFocused()
                    .toLowerCase();

                const matches = musicTracks
                    .filter((track) =>
                        musicTrackLabel(track)
                            .toLowerCase()
                            .includes(focusedValue),
                    )
                    .slice(0, 25);

                await interaction.respond(
                    matches.map((track) => ({
                        name: musicTrackLabel(track).slice(0, 100),
                        value: track,
                    })),
                );

                return;
            }

            await interaction.respond([]);
        } catch (error) {
            console.error("[AUTOCOMPLETE] Error:", error);
        }

        return;
    }

    // ======================================
    // KALIHAT COMMANDS
    // ======================================

    if (await handleKaliHatInteraction(interaction)) return;

    // ======================================
    // NEW FEATURE COMMANDS
    // ======================================

    if (
        interaction.isChatInputCommand() &&
        ["kalipass", "phenixgpt-exclusive", "suno-shop"].includes(
            interaction.commandName,
        )
    ) {
        if (!interaction.guildId) {
            await interaction.reply({
                content: "Use this command inside a server.",
                ephemeral: true,
            });
            return;
        }

        await getKaliHatData();
        const passUser = await getKaliPassUser(
            interaction.guildId,
            interaction.user.id,
        );
        const hatGuild = getKaliHatGuildData(interaction.guildId);
        const member = (hatGuild.members[interaction.user.id] ||= {
            coins: 0,
            hats: {},
        });

        if (interaction.commandName === "kalipass") {
            const action = interaction.options.getSubcommand();

            if (action === "status") {
                const quest = KALI_PASS_QUESTS[passUser.questIndex];

                await interaction.reply({
                    content:
                        `🎟️ **KaliPass**\n\n` +
                        `Total XP: **${passUser.totalXp}**\n` +
                        `Available XP: **${passUser.availableXp}**\n` +
                        `Completed quests: **${passUser.questIndex}/20**\n` +
                        `Current quest: **${quest ? quest.name : "All quests completed!"}**\n` +
                        `Reward: **${quest ? quest.xp + " XP" : "Complete"}**`,
                    ephemeral: true,
                });
                return;
            }

            if (action === "convert") {
                const coins = Math.floor(passUser.availableXp / 10);

                if (!coins) {
                    await interaction.reply({
                        content: "You need at least 10 available XP.",
                        ephemeral: true,
                    });
                    return;
                }

                passUser.availableXp -= coins * 10;
                member.coins += coins;

                await saveKaliPassData();
                await saveKaliHatData();

                await interaction.reply({
                    content: `Converted **${coins * 10} XP** into **${coins} KaliCoins**.`,
                    ephemeral: true,
                });
                return;
            }

            if (action === "nuke") {
                if (
                    !interaction.memberPermissions?.has(
                        PermissionFlagsBits.Administrator,
                    )
                ) {
                    await interaction.reply({
                        content: "Administrator permission required.",
                        ephemeral: true,
                    });
                    return;
                }

                if (!interaction.options.getBoolean("confirm")) {
                    await interaction.reply({
                        content: "Reset cancelled.",
                        ephemeral: true,
                    });
                    return;
                }

                const guild = kaliPassData.guilds[interaction.guildId];

                if (guild) {
                    for (const [id, oldUser] of Object.entries(guild.users)) {
                        guild.users[id] = freshPassProgress(oldUser);
                    }
                    guild.seasonStart = Date.now();
                }

                await saveKaliPassData();
                await interaction.reply({
                    content:
                        "KaliPass progress reset for this server. KaliCoins and permanent unlocks were preserved.",
                    ephemeral: true,
                });
                return;
            }
        }

        if (interaction.commandName === "phenixgpt-exclusive") {
            const id = interaction.options.getString("question", true);
            const price = 40;

            if (passUser.unlockedQuestions.includes(id)) {
                await interaction.reply({
                    content:
                        "You already own this question. Use /phenixgpt to ask it.",
                    ephemeral: true,
                });
                return;
            }

            if (member.coins < price) {
                await interaction.reply({
                    content: "You need 40 KaliCoins to purchase this question.",
                    ephemeral: true,
                });
                return;
            }

            member.coins -= price;
            passUser.unlockedQuestions.push(id);

            await saveKaliHatData();
            await saveKaliPassData();

            await interaction.reply({
                content: `Unlocked exclusive PhenixGPT question **${id}** permanently!`,
                ephemeral: true,
            });
            return;
        }

        if (interaction.commandName === "suno-shop") {
            const track = interaction.options.getString("track", true);
            const price = 60;

            if (passUser.unlockedTracks.includes(track)) {
                await interaction.reply({
                    content:
                        "You already own this track. Use /play to play it.",
                    ephemeral: true,
                });
                return;
            }

            if (member.coins < price) {
                await interaction.reply({
                    content: "You need 60 KaliCoins to purchase this track.",
                    ephemeral: true,
                });
                return;
            }

            member.coins -= price;
            passUser.unlockedTracks.push(track);

            await saveKaliHatData();
            await saveKaliPassData();

            await interaction.reply({
                content: `🎵 Permanently unlocked **${track}**! Use /play to listen.`,
                ephemeral: true,
            });
            return;
        }
    }

    // ======================================
    // MUSIC COMMANDS
    // ======================================

    if (interaction.isChatInputCommand()) {
        try {
            const handled = await handleMusicCommand(interaction);

            if (handled) return;
        } catch (error) {
            console.error("[MUSIC] Command handler error:", error);

            const errorMessage =
                "❌ A apărut o eroare la executarea comenzii muzicale.";

            if (interaction.deferred) {
                await interaction
                    .editReply({ content: errorMessage })
                    .catch(console.error);
            } else if (interaction.replied) {
                await interaction
                    .followUp({
                        content: errorMessage,
                        ephemeral: true,
                    })
                    .catch(console.error);
            } else {
                await interaction
                    .reply({
                        content: errorMessage,
                        ephemeral: true,
                    })
                    .catch(console.error);
            }

            return;
        }
    }

    // ======================================
    // /debug
    // ======================================

    if (interaction.commandName === "debug") {
        await interaction.reply(
            "```text\n" +
                "KALI LINUX TERMINAL OPERATOR\n" +
                "======================================\n" +
                `Bot: ${client.user.tag}\n` +
                "Status: ONLINE\n" +
                `Loaded commands: ${Object.keys(commands).length}\n` +
                `PhenixGPT questions: ${phenixGPTQuestions.length}\n` +
                "PhenixGPT: ENABLED\n" +
                "Slash commands: /debug /help /use /phenixgpt /updates /playerfinishkahoot /join /play /pause /resume /skip /stop /playlist /queue /nowplaying /kalihat-setup /kalihat-collection /kalihat-inventory /kalicoins /kalihat-stats\n" +
                "Message Content Intent: ENABLED\n" +
                "======================================\n" +
                "```",
        );

        return;
    }

    // ======================================
    // /help
    // ======================================

    if (interaction.commandName === "help") {
        await interaction.reply(
            "## KALI LINUX TERMINAL OPERATOR\n\n" +
                "**General commands:**\n" +
                "• `/debug` — Show bot debugging information\n" +
                "• `/help` — Show this help message\n" +
                "• `/use` — Use one of the bot's commands\n" +
                "• `/updates` — Show the latest bot updates\n\n" +
                "**PhenixGPT:**\n" +
                "• `/phenixgpt` — Ask the best artificial Phenix-telligence on the planet\n\n" +
                "**Music commands:**\n" +
                "• `/join` — Join your current voice channel\n" +
                "• `/play` — Play a track or add it to the queue\n" +
                "• `/pause` — Pause playback\n" +
                "• `/resume` — Resume playback\n" +
                "• `/skip` — Skip the current track\n" +
                "• `/stop` — Stop playback\n" +
                "• `/playlist` — View available tracks\n" +
                "• `/queue` — View the music queue\n" +
                "• `/nowplaying` — Show the currently playing track\n\n" +
                "**KaliHats and KaliCoins:**\n" +
                "• `/kalihat-setup` — Set the KaliHat spawn channel (admin only)\n" +
                "• `/kalihat-collection` — View your KaliHat collection\n" +
                "• `/kalihat-inventory` — View your KaliHat inventory\n" +
                "• `/kalicoins` — Check your KaliCoins balance\n" +
                "• `/kalihat-stats` — View KaliHat statistics\n\n" +
                "**Escape Room:**\n" +
                "• `/playerfinishkahoot` — Owner-only B5 confirmation\n\n" +
                "**Message commands:**\n" +
                "Use `$` followed by one of the available commands.\n\n" +
                "**About PhenixGPT:**\n" +
                "PhenixGPT contains 33 hilarious roast questions and answers inspired by Phenix4756.\n\n" +
                "**Music information:**\n" +
                "The music library is shared across servers. Each server has its own player and queue. Music controls work only in the bot's voice channel.\n\n" +
                "If the bot fails, DM <@1505883773001138227>.",
        );

        return;
    }

    // ======================================
    // /use
    // ======================================

    if (interaction.commandName === "use") {
        const command = interaction.options.getString("command", true);
        const response = commands[command];

        if (!response) {
            await interaction.reply({
                content: "❌ Command not found.",
                ephemeral: true,
            });

            return;
        }

        await interaction.reply(response);
        return;
    }

    // ======================================
    // /phenixgpt
    // ======================================

    if (interaction.commandName === "phenixgpt") {
        const questionId = interaction.options.getString("question", true);

        const selectedQuestion = [
            ...phenixGPTQuestions,
            ...EXCLUSIVE_PHENIX_QUESTIONS,
        ].find((item) => item.id === questionId);

        if (EXCLUSIVE_PHENIX_QUESTIONS.some((q) => q.id === questionId)) {
            const passUser = await getKaliPassUser(
                interaction.guildId,
                interaction.user.id,
            );

            if (!passUser.unlockedQuestions.includes(questionId)) {
                await interaction.reply({
                    content:
                        "🔒 This is an exclusive question. Purchase it using /phenixgpt-exclusive.",
                    ephemeral: true,
                });
                return;
            }
        }

        await interaction.reply(
            "🔥 **PhenixGPT:**\n\n" + selectedQuestion.answer,
        );

        await addKaliPassProgress(
            interaction.guildId,
            interaction.user.id,
            "questions",
        );
        return;

        if (!selectedQuestion) {
            await interaction.reply({
                content: "❌ PhenixGPT does not recognize that question.",
                ephemeral: true,
            });

            return;
        }

        await interaction.reply(
            "🔥 **PhenixGPT:**\n\n" + selectedQuestion.answer,
        );

        return;
    }

    // ======================================
    // /updates
    // ======================================

    if (interaction.commandName === "updates") {
        await interaction.reply(
            "**KALI LINUX TERMINAL OPERATOR**\n" +
                "**Version 1.1.3 — FUNCTIONAL**\n\n" +
                "**What's new?**\n" +
                "• Introduced three new functions! \n" +
                "• First, we launched a custom battlepass, KaliPass! Use /kalipass-status to begin and check for available quests.\n" +
                "• You can now spend your KaliCoins on exclusive tracks in the Listen To Suno Songs service.\n" +
                "• KaliCoins also can unlock 15 exclusive PhenixGPT questions.\n\n" +
                "We will continue adding new features and fixing errors in future versions. Thank you for using our bot!",
        );

        return;
    }
});

// ======================================
// MESSAGE COMMANDS
// ======================================

client.on("messageCreate", async (message) => {
    if (message.author.bot) {
        return;
    }
    if (await handleKaliHatMessage(message)) return;

    if (await handleEscapeAnswer(message)) return;
    const content = message.content.trim();

    // ======================================
    // SPECIAL SCAN COMMAND
    // ======================================

    if (
        content.toLowerCase().startsWith("sudo scan single ") &&
        content.toLowerCase().includes(" near")
    ) {
        await message.reply(
            "Scanning requested target...\n" +
                "████████████████████ 100%\n\n" +
                "Target scanned.\n" +
                "No suspicious activity detected.",
        );

        return;
    }

    // ======================================
    // $ COMMANDS
    // ======================================

    if (!content.startsWith("$")) {
        return;
    }

    const command = content.slice(1).trim();

    if (!command) {
        return;
    }

    const response = commands[command];

    if (response) {
        await message.reply(response);
        return;
    }

    // Case-insensitive fallback
    const matchingCommand = Object.keys(commands).find(
        (key) => key.toLowerCase() === command.toLowerCase(),
    );

    if (matchingCommand) {
        await message.reply(commands[matchingCommand]);
    }
});

// ======================================
// STARTUP
// ======================================

if (!process.env.DISCORD_TOKEN) {
    console.error("ERROR: DISCORD_TOKEN is missing!");
    process.exit(1);
}

console.log("======================================");
console.log("KALI LINUX TERMINAL OPERATOR");
console.log("======================================");

console.log("Token exists:", !!process.env.DISCORD_TOKEN);

client.once("clientReady", () => {
    console.log(`Logged in as: ${client.user.tag}`);
    console.log("Status: ONLINE");
    console.log(`Loaded commands: ${Object.keys(commands).length}`);
    console.log(`PhenixGPT questions: ${phenixGPTQuestions.length}`);
    console.log(
        "Slash commands: /debug /help /use /phenixgpt /updates /playerfinishkahoot /join /play /pause /resume /skip /stop /playlist /queue /nowplaying",
    );
    console.log("======================================");
});

// ======================================
// REPLIT WEB SERVER
// ======================================

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/plain",
    });

    res.end("Kali Linux Terminal Operator is online.");
});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Web server listening on port ${PORT}`);
});

// ======================================
// LOGIN
// ======================================

async function startBot() {
    try {
        await registerSlashCommands();
        await client.login(process.env.DISCORD_TOKEN);
    } catch (error) {
        console.error("[STARTUP] Bot startup failed:", error);
    }
}

startBot();

console.log("[INSTANCE] Process ID:", process.pid);
