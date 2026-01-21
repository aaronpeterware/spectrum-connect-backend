/**
 * Spectrum Connect - Gamification & Level System
 * Comprehensive tracking for XP, levels, achievements, and engagement
 */

const IELTSLevels = (function() {
    'use strict';

    // Level thresholds and names - Social Skills themed
    const LEVELS = [
        { name: 'Newcomer', minXP: 0, icon: '🌱', color: '#94a3b8' },
        { name: 'Explorer', minXP: 500, icon: '🧭', color: '#60a5fa' },
        { name: 'Connector', minXP: 1500, icon: '🤝', color: '#34d399' },
        { name: 'Socialite', minXP: 3500, icon: '⭐', color: '#fbbf24' },
        { name: 'Influencer', minXP: 7000, icon: '💫', color: '#a78bfa' },
        { name: 'Social Master', minXP: 15000, icon: '👑', color: '#f472b6' }
    ];

    // XP Awards for different activities
    const XP_AWARDS = {
        // Learning
        lessonComplete: 50,
        lessonStart: 10,
        moduleComplete: 200,
        courseComplete: 500,

        // Companion
        companionChat: 15,
        companionMessage: 5,
        voiceCallStart: 25,
        voiceCallMinute: 5,
        voiceCall5Min: 50,
        voiceCall10Min: 100,

        // Community
        communityPost: 25,
        communityComment: 10,
        communityLike: 2,
        receiveLike: 5,
        receiveComment: 10,

        // Engagement
        dailyLogin: 20,
        dailyStreak: 20,
        weekStreak: 100,
        monthStreak: 500,

        // Store
        purchase: 50,
        subscription: 200,

        // Profile
        completeProfile: 100,
        uploadPhoto: 50,

        // Misc
        referral: 300,
        firstAction: 100,
        perfectScore: 75,
        helpUser: 25
    };

    // Achievement definitions - Comprehensive categories
    const ACHIEVEMENTS = {
        // Getting Started
        onboarding: [
            { id: 'welcome', name: 'Welcome!', description: 'Create your account', icon: '🎉', xp: 50, requirement: { type: 'account_created' } },
            { id: 'profile_complete', name: 'Looking Good', description: 'Complete your profile', icon: '✨', xp: 100, requirement: { type: 'profile_complete' } },
            { id: 'first_photo', name: 'Picture Perfect', description: 'Upload a profile photo', icon: '📸', xp: 50, requirement: { type: 'photo_uploaded' } },
            { id: 'explorer', name: 'Explorer', description: 'Visit all main sections', icon: '🧭', xp: 75, requirement: { type: 'sections_visited', count: 5 } }
        ],

        // Learning Achievements
        learning: [
            { id: 'first_lesson', name: 'First Steps', description: 'Complete your first lesson', icon: '📚', xp: 100, requirement: { type: 'lessons', count: 1 } },
            { id: 'lesson_5', name: 'Quick Learner', description: 'Complete 5 lessons', icon: '📖', xp: 150, requirement: { type: 'lessons', count: 5 } },
            { id: 'lesson_10', name: 'Dedicated Learner', description: 'Complete 10 lessons', icon: '🎓', xp: 200, requirement: { type: 'lessons', count: 10 } },
            { id: 'lesson_25', name: 'Knowledge Seeker', description: 'Complete 25 lessons', icon: '📚', xp: 400, requirement: { type: 'lessons', count: 25 } },
            { id: 'lesson_50', name: 'Master Student', description: 'Complete 50 lessons', icon: '🏆', xp: 750, requirement: { type: 'lessons', count: 50 } },
            { id: 'module_master', name: 'Module Master', description: 'Complete an entire module', icon: '🌟', xp: 300, requirement: { type: 'modules', count: 1 } },
            { id: 'dating_fundamentals', name: 'Dating 101', description: 'Complete Dating Fundamentals', icon: '💝', xp: 250, requirement: { type: 'course', course: 'dating_fundamentals' } },
            { id: 'conversation_master', name: 'Smooth Talker', description: 'Complete Conversation Mastery', icon: '🗣️', xp: 250, requirement: { type: 'course', course: 'conversation_mastery' } },
            { id: 'confidence_builder', name: 'Confident', description: 'Complete Building Confidence', icon: '💪', xp: 250, requirement: { type: 'course', course: 'confidence' } }
        ],

        // Companion/Practice Achievements
        practice: [
            { id: 'first_companion', name: 'First Chat', description: 'Start a companion conversation', icon: '💬', xp: 100, requirement: { type: 'companion_chats', count: 1 } },
            { id: 'companion_10', name: 'Regular Chatter', description: 'Have 10 companion sessions', icon: '🗨️', xp: 200, requirement: { type: 'companion_chats', count: 10 } },
            { id: 'companion_50', name: 'Conversation Pro', description: 'Have 50 companion sessions', icon: '🌟', xp: 500, requirement: { type: 'companion_chats', count: 50 } },
            { id: 'first_call', name: 'Voice Unlocked', description: 'Make your first voice call', icon: '📞', xp: 150, requirement: { type: 'voice_calls', count: 1 } },
            { id: 'calls_10', name: 'Voice Master', description: 'Complete 10 voice calls', icon: '🎤', xp: 300, requirement: { type: 'voice_calls', count: 10 } },
            { id: 'call_marathon', name: 'Deep Connection', description: 'Have a 10+ minute call', icon: '⏰', xp: 200, requirement: { type: 'call_duration', minutes: 10 } },
            { id: 'messages_100', name: 'Chatty', description: 'Send 100 messages', icon: '✉️', xp: 150, requirement: { type: 'messages', count: 100 } },
            { id: 'messages_500', name: 'Message Maven', description: 'Send 500 messages', icon: '📨', xp: 400, requirement: { type: 'messages', count: 500 } }
        ],

        // Streak Achievements
        streak: [
            { id: 'streak_3', name: 'Getting Started', description: '3-day login streak', icon: '🔥', xp: 50, requirement: { type: 'streak', days: 3 } },
            { id: 'streak_7', name: 'Week Warrior', description: '7-day login streak', icon: '⚡', xp: 150, requirement: { type: 'streak', days: 7 } },
            { id: 'streak_14', name: 'Committed', description: '14-day login streak', icon: '💪', xp: 300, requirement: { type: 'streak', days: 14 } },
            { id: 'streak_30', name: 'Monthly Master', description: '30-day login streak', icon: '🌙', xp: 600, requirement: { type: 'streak', days: 30 } },
            { id: 'streak_60', name: 'Unstoppable', description: '60-day login streak', icon: '🚀', xp: 1000, requirement: { type: 'streak', days: 60 } },
            { id: 'streak_100', name: 'Century Champion', description: '100-day login streak', icon: '👑', xp: 2000, requirement: { type: 'streak', days: 100 } }
        ],

        // Social/Community Achievements
        social: [
            { id: 'first_post', name: 'First Post', description: 'Create your first community post', icon: '📝', xp: 50, requirement: { type: 'posts', count: 1 } },
            { id: 'posts_10', name: 'Active Member', description: 'Create 10 community posts', icon: '📰', xp: 200, requirement: { type: 'posts', count: 10 } },
            { id: 'first_comment', name: 'Commenter', description: 'Leave your first comment', icon: '💭', xp: 25, requirement: { type: 'comments', count: 1 } },
            { id: 'comments_25', name: 'Engaged', description: 'Leave 25 comments', icon: '🗣️', xp: 150, requirement: { type: 'comments', count: 25 } },
            { id: 'likes_received_10', name: 'Popular', description: 'Receive 10 likes', icon: '❤️', xp: 100, requirement: { type: 'likes_received', count: 10 } },
            { id: 'likes_received_50', name: 'Community Star', description: 'Receive 50 likes', icon: '⭐', xp: 300, requirement: { type: 'likes_received', count: 50 } },
            { id: 'helper', name: 'Helpful', description: 'Help 5 community members', icon: '🤝', xp: 200, requirement: { type: 'helped', count: 5 } },
            { id: 'community_hero', name: 'Community Hero', description: 'Help 20 community members', icon: '🦸', xp: 500, requirement: { type: 'helped', count: 20 } }
        ],

        // Store/Purchase Achievements
        store: [
            { id: 'first_purchase', name: 'Supporter', description: 'Make your first purchase', icon: '🛒', xp: 100, requirement: { type: 'purchases', count: 1 } },
            { id: 'subscriber', name: 'Subscriber', description: 'Subscribe to Pro or Premium', icon: '💎', xp: 200, requirement: { type: 'subscription' } },
            { id: 'premium_member', name: 'Premium Member', description: 'Upgrade to Premium', icon: '👑', xp: 300, requirement: { type: 'premium' } },
            { id: 'moments_1000', name: 'Moment Collector', description: 'Accumulate 1000 moments', icon: '✨', xp: 100, requirement: { type: 'moments_total', count: 1000 } },
            { id: 'moments_5000', name: 'Moment Master', description: 'Accumulate 5000 moments', icon: '🌟', xp: 250, requirement: { type: 'moments_total', count: 5000 } }
        ],

        // Special/Hidden Achievements
        special: [
            { id: 'early_bird', name: 'Early Bird', description: 'Use the app before 6 AM', icon: '🌅', xp: 50, requirement: { type: 'early_bird' } },
            { id: 'night_owl', name: 'Night Owl', description: 'Use the app after midnight', icon: '🦉', xp: 50, requirement: { type: 'night_owl' } },
            { id: 'weekend_warrior', name: 'Weekend Warrior', description: 'Use the app on weekends', icon: '🎮', xp: 50, requirement: { type: 'weekend' } },
            { id: 'social_master', name: 'Social Master', description: 'Reach Social Master level', icon: '👑', xp: 0, requirement: { type: 'level', level: 'Social Master' } },
            { id: 'comeback', name: 'Welcome Back', description: 'Return after 30+ days', icon: '🔄', xp: 100, requirement: { type: 'comeback' } },
            { id: 'referral', name: 'Ambassador', description: 'Refer a friend who joins', icon: '📣', xp: 300, requirement: { type: 'referrals', count: 1 } },
            { id: 'all_badges', name: 'Completionist', description: 'Unlock all other badges', icon: '🏅', xp: 1000, requirement: { type: 'all_badges' } }
        ]
    };

    // Storage keys
    const STORAGE_KEY = 'spectrum_user_progress';
    const GAMIFICATION_KEY = 'spectrum_gamification';

    // Default user progress
    const DEFAULT_PROGRESS = {
        xp: 0,
        level: 0,
        streak: 0,
        longestStreak: 0,
        lastActiveDate: null,
        firstActiveDate: null,
        totalTimeMinutes: 0,
        achievements: [],
        stats: {
            // Learning
            lessonsStarted: 0,
            lessonsCompleted: 0,
            modulesCompleted: 0,
            coursesCompleted: [],

            // Companion
            companionChats: 0,
            companionMessages: 0,
            voiceCalls: 0,
            voiceCallMinutes: 0,
            longestCallMinutes: 0,

            // Community
            postsCreated: 0,
            commentsCreated: 0,
            likesGiven: 0,
            likesReceived: 0,
            commentsReceived: 0,
            usersHelped: 0,

            // Engagement
            totalLogins: 0,
            pagesVisited: [],
            sectionsVisited: [],

            // Store
            purchases: 0,
            totalSpent: 0,
            momentsEarned: 0,
            momentsSpent: 0,
            hasSubscription: false,
            isPremium: false,

            // Profile
            profileComplete: false,
            photoUploaded: false,

            // Misc
            referrals: 0,
            perfectScores: 0
        },
        weeklyActivity: {},
        dailyXP: {}
    };

    function getProgress() {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                const parsed = JSON.parse(stored);
                // Deep merge with defaults to handle new fields
                return deepMerge(DEFAULT_PROGRESS, parsed);
            }
        } catch (e) {
            console.error('Error loading progress:', e);
        }
        return JSON.parse(JSON.stringify(DEFAULT_PROGRESS));
    }

    function deepMerge(target, source) {
        const output = { ...target };
        for (const key in source) {
            if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
                output[key] = deepMerge(target[key] || {}, source[key]);
            } else {
                output[key] = source[key];
            }
        }
        return output;
    }

    function saveProgress(progress) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
            // Dispatch event for other parts of the app
            window.dispatchEvent(new CustomEvent('progressUpdated', { detail: progress }));
        } catch (e) {
            console.error('Error saving progress:', e);
        }
    }

    function getLevelInfo(xp) {
        let currentLevel = LEVELS[0];
        let nextLevel = LEVELS[1];
        let levelIndex = 0;

        for (let i = LEVELS.length - 1; i >= 0; i--) {
            if (xp >= LEVELS[i].minXP) {
                currentLevel = LEVELS[i];
                nextLevel = LEVELS[i + 1] || null;
                levelIndex = i;
                break;
            }
        }

        const xpInLevel = xp - currentLevel.minXP;
        const xpForNextLevel = nextLevel ? nextLevel.minXP - currentLevel.minXP : 0;
        const progressPercent = nextLevel ? Math.min((xpInLevel / xpForNextLevel) * 100, 100) : 100;

        return {
            current: currentLevel,
            next: nextLevel,
            index: levelIndex,
            xpInLevel,
            xpForNextLevel,
            progressPercent,
            xpNeeded: nextLevel ? nextLevel.minXP - xp : 0
        };
    }

    function awardXP(amount, activity = 'general', silent = false) {
        const progress = getProgress();
        const oldLevel = getLevelInfo(progress.xp);
        const today = new Date().toISOString().split('T')[0];

        progress.xp += amount;
        progress.dailyXP[today] = (progress.dailyXP[today] || 0) + amount;

        const newLevel = getLevelInfo(progress.xp);
        saveProgress(progress);

        const result = {
            xpAwarded: amount,
            totalXP: progress.xp,
            leveledUp: newLevel.index > oldLevel.index,
            oldLevel: oldLevel.current,
            newLevel: newLevel.current,
            activity
        };

        if (result.leveledUp && !silent) {
            triggerLevelUpCelebration(newLevel.current);
        }

        if (!silent) {
            showXPToast(amount, activity);
        }

        window.dispatchEvent(new CustomEvent('xpAwarded', { detail: result }));

        return result;
    }

    // Track specific activities
    function trackActivity(activityType, data = {}) {
        const progress = getProgress();
        let xpEarned = 0;
        const today = new Date().toISOString().split('T')[0];
        const hour = new Date().getHours();
        const dayOfWeek = new Date().getDay();

        // Update streak
        if (progress.lastActiveDate !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toISOString().split('T')[0];

            if (progress.lastActiveDate === yesterdayStr) {
                progress.streak += 1;
                xpEarned += XP_AWARDS.dailyStreak;
                if (progress.streak === 7) xpEarned += XP_AWARDS.weekStreak;
                if (progress.streak === 30) xpEarned += XP_AWARDS.monthStreak;
            } else if (progress.lastActiveDate) {
                // Check for comeback (30+ days)
                const lastActive = new Date(progress.lastActiveDate);
                const daysSince = Math.floor((new Date() - lastActive) / (1000 * 60 * 60 * 24));
                if (daysSince >= 30) {
                    progress.stats.comeback = true;
                }
                progress.streak = 1;
            } else {
                progress.streak = 1;
            }

            progress.longestStreak = Math.max(progress.longestStreak, progress.streak);
            progress.lastActiveDate = today;
            progress.stats.totalLogins += 1;
            xpEarned += XP_AWARDS.dailyLogin;
        }

        // First active date
        if (!progress.firstActiveDate) {
            progress.firstActiveDate = today;
        }

        // Track weekly activity
        progress.weeklyActivity[today] = (progress.weeklyActivity[today] || 0) + 1;

        // Check time-based achievements
        if (hour < 6 && !progress.achievements.includes('early_bird')) {
            progress.stats.earlyBird = true;
        }
        if (hour >= 0 && hour < 5 && !progress.achievements.includes('night_owl')) {
            progress.stats.nightOwl = true;
        }
        if ((dayOfWeek === 0 || dayOfWeek === 6) && !progress.achievements.includes('weekend_warrior')) {
            progress.stats.weekend = true;
        }

        // Handle specific activity types
        switch (activityType) {
            case 'lesson_start':
                progress.stats.lessonsStarted += 1;
                xpEarned += XP_AWARDS.lessonStart;
                break;

            case 'lesson_complete':
                progress.stats.lessonsCompleted += 1;
                xpEarned += XP_AWARDS.lessonComplete;
                break;

            case 'module_complete':
                progress.stats.modulesCompleted += 1;
                xpEarned += XP_AWARDS.moduleComplete;
                break;

            case 'course_complete':
                if (data.course && !progress.stats.coursesCompleted.includes(data.course)) {
                    progress.stats.coursesCompleted.push(data.course);
                    xpEarned += XP_AWARDS.courseComplete;
                }
                break;

            case 'companion_chat':
                progress.stats.companionChats += 1;
                xpEarned += XP_AWARDS.companionChat;
                break;

            case 'companion_message':
                progress.stats.companionMessages += 1;
                xpEarned += XP_AWARDS.companionMessage;
                break;

            case 'voice_call_start':
                progress.stats.voiceCalls += 1;
                xpEarned += XP_AWARDS.voiceCallStart;
                break;

            case 'voice_call_minute':
                progress.stats.voiceCallMinutes += 1;
                xpEarned += XP_AWARDS.voiceCallMinute;
                // Bonus for longer calls
                if (data.totalMinutes === 5) xpEarned += XP_AWARDS.voiceCall5Min;
                if (data.totalMinutes === 10) xpEarned += XP_AWARDS.voiceCall10Min;
                progress.stats.longestCallMinutes = Math.max(progress.stats.longestCallMinutes, data.totalMinutes || 0);
                break;

            case 'community_post':
                progress.stats.postsCreated += 1;
                xpEarned += XP_AWARDS.communityPost;
                break;

            case 'community_comment':
                progress.stats.commentsCreated += 1;
                xpEarned += XP_AWARDS.communityComment;
                break;

            case 'community_like':
                progress.stats.likesGiven += 1;
                xpEarned += XP_AWARDS.communityLike;
                break;

            case 'receive_like':
                progress.stats.likesReceived += 1;
                xpEarned += XP_AWARDS.receiveLike;
                break;

            case 'receive_comment':
                progress.stats.commentsReceived += 1;
                xpEarned += XP_AWARDS.receiveComment;
                break;

            case 'help_user':
                progress.stats.usersHelped += 1;
                xpEarned += XP_AWARDS.helpUser;
                break;

            case 'purchase':
                progress.stats.purchases += 1;
                progress.stats.totalSpent += data.amount || 0;
                xpEarned += XP_AWARDS.purchase;
                break;

            case 'subscription':
                progress.stats.hasSubscription = true;
                if (data.tier === 'premium') {
                    progress.stats.isPremium = true;
                }
                xpEarned += XP_AWARDS.subscription;
                break;

            case 'moments_earned':
                progress.stats.momentsEarned += data.amount || 0;
                break;

            case 'moments_spent':
                progress.stats.momentsSpent += data.amount || 0;
                break;

            case 'profile_complete':
                progress.stats.profileComplete = true;
                xpEarned += XP_AWARDS.completeProfile;
                break;

            case 'photo_upload':
                progress.stats.photoUploaded = true;
                xpEarned += XP_AWARDS.uploadPhoto;
                break;

            case 'referral':
                progress.stats.referrals += 1;
                xpEarned += XP_AWARDS.referral;
                break;

            case 'page_visit':
                if (data.page && !progress.stats.pagesVisited.includes(data.page)) {
                    progress.stats.pagesVisited.push(data.page);
                }
                if (data.section && !progress.stats.sectionsVisited.includes(data.section)) {
                    progress.stats.sectionsVisited.push(data.section);
                }
                break;
        }

        // Time tracking
        if (data.timeMinutes) {
            progress.totalTimeMinutes += data.timeMinutes;
        }

        saveProgress(progress);

        // Award XP if any
        if (xpEarned > 0) {
            awardXP(xpEarned, activityType, data.silent);
        }

        // Check for new achievements
        const newAchievements = checkAchievements();

        return {
            xpEarned,
            streak: progress.streak,
            totalXP: progress.xp,
            newAchievements
        };
    }

    function checkAchievements() {
        const progress = getProgress();
        const newAchievements = [];

        const allAchievements = [
            ...ACHIEVEMENTS.onboarding,
            ...ACHIEVEMENTS.learning,
            ...ACHIEVEMENTS.practice,
            ...ACHIEVEMENTS.streak,
            ...ACHIEVEMENTS.social,
            ...ACHIEVEMENTS.store,
            ...ACHIEVEMENTS.special
        ];

        allAchievements.forEach(achievement => {
            if (progress.achievements.includes(achievement.id)) return;

            let unlocked = false;
            const req = achievement.requirement;

            switch (req.type) {
                case 'account_created':
                    unlocked = true; // Always unlocked if checking
                    break;
                case 'profile_complete':
                    unlocked = progress.stats.profileComplete;
                    break;
                case 'photo_uploaded':
                    unlocked = progress.stats.photoUploaded;
                    break;
                case 'sections_visited':
                    unlocked = progress.stats.sectionsVisited.length >= req.count;
                    break;
                case 'lessons':
                    unlocked = progress.stats.lessonsCompleted >= req.count;
                    break;
                case 'modules':
                    unlocked = progress.stats.modulesCompleted >= req.count;
                    break;
                case 'course':
                    unlocked = progress.stats.coursesCompleted.includes(req.course);
                    break;
                case 'companion_chats':
                    unlocked = progress.stats.companionChats >= req.count;
                    break;
                case 'voice_calls':
                    unlocked = progress.stats.voiceCalls >= req.count;
                    break;
                case 'call_duration':
                    unlocked = progress.stats.longestCallMinutes >= req.minutes;
                    break;
                case 'messages':
                    unlocked = progress.stats.companionMessages >= req.count;
                    break;
                case 'streak':
                    unlocked = progress.streak >= req.days || progress.longestStreak >= req.days;
                    break;
                case 'posts':
                    unlocked = progress.stats.postsCreated >= req.count;
                    break;
                case 'comments':
                    unlocked = progress.stats.commentsCreated >= req.count;
                    break;
                case 'likes_received':
                    unlocked = progress.stats.likesReceived >= req.count;
                    break;
                case 'helped':
                    unlocked = progress.stats.usersHelped >= req.count;
                    break;
                case 'purchases':
                    unlocked = progress.stats.purchases >= req.count;
                    break;
                case 'subscription':
                    unlocked = progress.stats.hasSubscription;
                    break;
                case 'premium':
                    unlocked = progress.stats.isPremium;
                    break;
                case 'moments_total':
                    unlocked = progress.stats.momentsEarned >= req.count;
                    break;
                case 'early_bird':
                    unlocked = progress.stats.earlyBird;
                    break;
                case 'night_owl':
                    unlocked = progress.stats.nightOwl;
                    break;
                case 'weekend':
                    unlocked = progress.stats.weekend;
                    break;
                case 'level':
                    const levelInfo = getLevelInfo(progress.xp);
                    unlocked = levelInfo.current.name === req.level;
                    break;
                case 'comeback':
                    unlocked = progress.stats.comeback;
                    break;
                case 'referrals':
                    unlocked = progress.stats.referrals >= req.count;
                    break;
                case 'all_badges':
                    // Check if all other badges are unlocked
                    const totalPossible = allAchievements.filter(a => a.id !== 'all_badges').length;
                    unlocked = progress.achievements.length >= totalPossible;
                    break;
            }

            if (unlocked) {
                progress.achievements.push(achievement.id);
                newAchievements.push(achievement);
                if (achievement.xp > 0) {
                    progress.xp += achievement.xp;
                }
            }
        });

        if (newAchievements.length > 0) {
            saveProgress(progress);
            newAchievements.forEach(achievement => {
                triggerAchievementUnlock(achievement);
            });
        }

        return newAchievements;
    }

    function triggerLevelUpCelebration(level) {
        const overlay = document.createElement('div');
        overlay.className = 'level-up-overlay';
        overlay.innerHTML = `
            <div class="level-up-modal">
                <div class="level-up-particles"></div>
                <div class="level-up-icon">${level.icon}</div>
                <h2>Level Up!</h2>
                <p>You've reached <strong style="color: ${level.color}">${level.name}</strong></p>
                <button class="level-up-btn" onclick="this.closest('.level-up-overlay').remove()">Awesome!</button>
            </div>
        `;
        document.body.appendChild(overlay);
        createConfetti(overlay.querySelector('.level-up-particles'));
        setTimeout(() => overlay.remove(), 5000);
    }

    function triggerAchievementUnlock(achievement) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-icon">${achievement.icon}</div>
            <div class="achievement-info">
                <div class="achievement-title">Achievement Unlocked!</div>
                <div class="achievement-name">${achievement.name}</div>
                <div class="achievement-xp">+${achievement.xp} XP</div>
            </div>
        `;
        document.body.appendChild(notification);
        setTimeout(() => notification.classList.add('show'), 100);
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 4000);

        // Also add to notifications
        try {
            const notifications = JSON.parse(localStorage.getItem('spectrumNotifications') || '[]');
            notifications.unshift({
                id: 'achievement-' + achievement.id + '-' + Date.now(),
                type: 'achievement',
                user: { name: 'Spectrum Connect', initials: 'SC', avatar: null },
                text: 'You earned a new badge',
                title: achievement.name,
                preview: achievement.description,
                time: Date.now(),
                read: false,
                url: '/dashboard/achievements.html#' + achievement.id
            });
            localStorage.setItem('spectrumNotifications', JSON.stringify(notifications));
            if (typeof window.updateMobileNotificationBadge === 'function') {
                window.updateMobileNotificationBadge();
            }
        } catch (e) {
            console.error('Error adding achievement notification:', e);
        }
    }

    function showXPToast(amount, activity) {
        const toast = document.createElement('div');
        toast.className = 'xp-toast';
        toast.innerHTML = `+${amount} XP`;
        document.body.appendChild(toast);
        setTimeout(() => toast.classList.add('show'), 10);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    }

    function createConfetti(container) {
        const colors = ['#7c3aed', '#f59e0b', '#10b981', '#ef4444', '#3b82f6', '#ec4899'];
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';
            confetti.style.cssText = `
                left: ${Math.random() * 100}%;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                animation-delay: ${Math.random() * 0.5}s;
                animation-duration: ${1 + Math.random()}s;
            `;
            container.appendChild(confetti);
        }
    }

    function getAllAchievements() {
        const progress = getProgress();
        return {
            onboarding: ACHIEVEMENTS.onboarding.map(a => ({ ...a, unlocked: progress.achievements.includes(a.id) })),
            learning: ACHIEVEMENTS.learning.map(a => ({ ...a, unlocked: progress.achievements.includes(a.id) })),
            practice: ACHIEVEMENTS.practice.map(a => ({ ...a, unlocked: progress.achievements.includes(a.id) })),
            streak: ACHIEVEMENTS.streak.map(a => ({ ...a, unlocked: progress.achievements.includes(a.id) })),
            social: ACHIEVEMENTS.social.map(a => ({ ...a, unlocked: progress.achievements.includes(a.id) })),
            store: ACHIEVEMENTS.store.map(a => ({ ...a, unlocked: progress.achievements.includes(a.id) })),
            special: ACHIEVEMENTS.special.map(a => ({ ...a, unlocked: progress.achievements.includes(a.id) }))
        };
    }

    function getNextAchievableBadges(limit = 3) {
        const progress = getProgress();
        const candidates = [];

        const allAchievements = [
            ...ACHIEVEMENTS.onboarding,
            ...ACHIEVEMENTS.learning,
            ...ACHIEVEMENTS.practice,
            ...ACHIEVEMENTS.streak,
            ...ACHIEVEMENTS.social,
            ...ACHIEVEMENTS.store
        ];

        allAchievements.forEach(achievement => {
            if (progress.achievements.includes(achievement.id)) return;

            let progressPercent = 0;
            let current = 0;
            let target = 1;
            const req = achievement.requirement;

            switch (req.type) {
                case 'lessons':
                    current = progress.stats.lessonsCompleted;
                    target = req.count;
                    break;
                case 'modules':
                    current = progress.stats.modulesCompleted;
                    target = req.count;
                    break;
                case 'companion_chats':
                    current = progress.stats.companionChats;
                    target = req.count;
                    break;
                case 'voice_calls':
                    current = progress.stats.voiceCalls;
                    target = req.count;
                    break;
                case 'messages':
                    current = progress.stats.companionMessages;
                    target = req.count;
                    break;
                case 'streak':
                    current = Math.max(progress.streak, progress.longestStreak);
                    target = req.days;
                    break;
                case 'posts':
                    current = progress.stats.postsCreated;
                    target = req.count;
                    break;
                case 'comments':
                    current = progress.stats.commentsCreated;
                    target = req.count;
                    break;
                case 'likes_received':
                    current = progress.stats.likesReceived;
                    target = req.count;
                    break;
                case 'helped':
                    current = progress.stats.usersHelped;
                    target = req.count;
                    break;
                case 'sections_visited':
                    current = progress.stats.sectionsVisited.length;
                    target = req.count;
                    break;
                case 'moments_total':
                    current = progress.stats.momentsEarned;
                    target = req.count;
                    break;
                case 'call_duration':
                    current = progress.stats.longestCallMinutes;
                    target = req.minutes;
                    break;
            }

            progressPercent = (current / target) * 100;

            if (progressPercent > 0 && progressPercent < 100) {
                candidates.push({
                    ...achievement,
                    progressPercent: Math.min(progressPercent, 99),
                    current,
                    target
                });
            }
        });

        candidates.sort((a, b) => b.progressPercent - a.progressPercent);
        return candidates.slice(0, limit);
    }

    function getWeeklyActivity() {
        const progress = getProgress();
        const activity = [];
        const today = new Date();

        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];
            activity.push({
                date: dateStr,
                dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
                count: progress.weeklyActivity[dateStr] || 0,
                xp: progress.dailyXP[dateStr] || 0
            });
        }

        return activity;
    }

    function formatTime(minutes) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        if (hours === 0) return `${mins}m`;
        if (mins === 0) return `${hours}h`;
        return `${hours}h ${mins}m`;
    }

    function getWeeklyXP() {
        const weekActivity = getWeeklyActivity();
        return weekActivity.reduce((sum, day) => sum + day.xp, 0);
    }

    function resetProgress() {
        localStorage.removeItem(STORAGE_KEY);
        return getProgress();
    }

    // Legacy support for recordActivity
    function recordActivity(activityType, data = {}) {
        return trackActivity(activityType, data);
    }

    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        .level-up-overlay {
            position: fixed; top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            display: flex; align-items: center; justify-content: center;
            z-index: 10000; animation: fadeIn 0.3s ease;
        }
        .level-up-modal {
            background: linear-gradient(135deg, #1e1e2e 0%, #2d2d44 100%);
            border-radius: 24px; padding: 3rem; text-align: center;
            position: relative; overflow: hidden; animation: scaleIn 0.5s ease;
            max-width: 90%; margin: 20px;
        }
        .level-up-icon { font-size: 5rem; margin-bottom: 1rem; animation: bounce 0.6s ease infinite; }
        .level-up-modal h2 { color: white; font-size: 2.5rem; margin-bottom: 0.5rem; }
        .level-up-modal p { color: #a0a0a0; font-size: 1.25rem; margin-bottom: 2rem; }
        .level-up-btn {
            background: linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%);
            color: white; border: none; padding: 1rem 3rem; border-radius: 12px;
            font-size: 1.1rem; font-weight: 600; cursor: pointer; transition: transform 0.2s;
        }
        .level-up-btn:hover { transform: scale(1.05); }
        .level-up-particles { position: absolute; top: 0; left: 0; right: 0; bottom: 0; pointer-events: none; overflow: hidden; }
        .confetti-piece {
            position: absolute; width: 10px; height: 10px; top: 50%;
            border-radius: 2px; animation: confettiFall 1s ease-out forwards;
        }
        @keyframes confettiFall {
            0% { transform: translateY(0) rotate(0deg); opacity: 1; }
            100% { transform: translateY(300px) rotate(720deg); opacity: 0; }
        }
        .achievement-notification {
            position: fixed; bottom: 100px; right: 20px;
            background: linear-gradient(135deg, #1e1e2e 0%, #2d2d44 100%);
            border: 2px solid #7c3aed; border-radius: 16px; padding: 1rem 1.5rem;
            display: flex; align-items: center; gap: 1rem; z-index: 9999;
            transform: translateX(120%); transition: transform 0.3s ease;
            box-shadow: 0 10px 40px rgba(124, 58, 237, 0.3);
            max-width: calc(100vw - 40px);
        }
        .achievement-notification.show { transform: translateX(0); }
        .achievement-icon { font-size: 2.5rem; flex-shrink: 0; }
        .achievement-info { color: white; min-width: 0; }
        .achievement-title { font-size: 0.75rem; color: #7c3aed; text-transform: uppercase; letter-spacing: 1px; }
        .achievement-name { font-size: 1.1rem; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .achievement-xp { color: #10b981; font-weight: 600; }
        .xp-toast {
            position: fixed; top: 80px; right: 20px;
            background: linear-gradient(135deg, #10b981 0%, #059669 100%);
            color: white; padding: 0.75rem 1.5rem; border-radius: 50px;
            font-weight: 700; font-size: 1rem; z-index: 9998;
            transform: translateY(-20px); opacity: 0; transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
        }
        .xp-toast.show { transform: translateY(0); opacity: 1; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes scaleIn { from { transform: scale(0.5); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @media (max-width: 768px) {
            .achievement-notification { bottom: 80px; left: 20px; right: 20px; }
            .level-up-modal { padding: 2rem; }
            .level-up-icon { font-size: 4rem; }
            .level-up-modal h2 { font-size: 2rem; }
        }
    `;
    document.head.appendChild(style);

    // Auto-track page visits
    document.addEventListener('DOMContentLoaded', () => {
        const path = window.location.pathname;
        const pageName = path.split('/').pop().replace('.html', '') || 'home';

        // Determine section based on page
        let section = 'other';
        if (path.includes('community')) section = 'community';
        else if (path.includes('learning') || path.includes('lesson')) section = 'learning';
        else if (path.includes('companion')) section = 'companion';
        else if (path.includes('message')) section = 'messages';
        else if (path.includes('store')) section = 'store';
        else if (path.includes('settings') || path.includes('profile')) section = 'account';
        else if (path.includes('achievement') || path.includes('progress')) section = 'progress';

        trackActivity('page_visit', { page: pageName, section });
    });

    return {
        LEVELS, XP_AWARDS, ACHIEVEMENTS,
        getProgress, saveProgress, getLevelInfo, awardXP,
        trackActivity, recordActivity, checkAchievements,
        getAllAchievements, getNextAchievableBadges,
        getWeeklyActivity, getWeeklyXP, formatTime,
        resetProgress, triggerLevelUpCelebration, triggerAchievementUnlock
    };
})();

// Global access
window.IELTSLevels = IELTSLevels;
window.SpectrumGamification = IELTSLevels;

if (typeof module !== 'undefined' && module.exports) {
    module.exports = IELTSLevels;
}
