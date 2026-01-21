# Secrets AI Platform - Technical Documentation Summary

**Source:** https://wiki.secrets.ai/
**Compiled:** January 17, 2026
**Purpose:** Reference documentation for building similar AI companion systems

---

## Table of Contents

1. [Platform Overview](#platform-overview)
2. [System Architecture](#system-architecture)
3. [Memory System](#memory-system)
4. [AI Models and Chat Features](#ai-models-and-chat-features)
5. [Voice and Audio System](#voice-and-audio-system)
6. [Character System](#character-system)
7. [Media Generation](#media-generation)
8. [Conversation Management](#conversation-management)
9. [Subscription and Economy](#subscription-and-economy)
10. [User Settings and Preferences](#user-settings-and-preferences)
11. [Integration Features](#integration-features)
12. [Technical Changelog Insights](#technical-changelog-insights)

---

## Platform Overview

Secrets AI is an AI companion platform that enables users to:
- Chat with AI characters with unique personalities
- Generate images and videos based on conversations
- Build meaningful relationships through persistent memory
- Have real-time voice conversations with AI companions
- Create custom AI characters

**Key Differentiators:**
- Companions remember details about users across conversations
- Adaptive conversation style matching
- Multi-modal content creation (text, image, video, audio)
- Persistent relationship progression

---

## System Architecture

### Frontend Stack
- **Framework:** Next.js (React-based)
- **Language:** TypeScript/JavaScript
- **Styling:** Tailwind CSS with component-based UI
- **Documentation:** GitBook static site generator
- **Features:** Real-time theme switching (light/dark modes)

### Backend Infrastructure
- Static CDN hosting for documentation
- API endpoints for visitor tracking and analytics
- JWT authentication tokens for API access
- Rate limiting with scalable backend (1,000,000x multiplier noted)
- Cookie-based analytics and session tracking

### Data Persistence
- User memories stored server-side
- Per-companion memory profiles
- Visitor session tracking
- Secure token-based image/video URLs
- Global CDN for media delivery

---

## Memory System

### How Memories Work

The memory system operates through **automatic detection and storage**:

1. User shares information in chat
2. Companion automatically detects important data
3. Information is saved to the user's memory profile
4. Companion references saved memories in future conversations

**Version 4.4.0+ Enhancement:** Memory extraction happens in the background while chatting, with a review system where users can accept or decline newly extracted memories.

### Memory Categories

The system captures five types of information:

| Category | Examples |
|----------|----------|
| **Personal Information** | Age, location, occupation, family details |
| **Preferences & Interests** | Hobbies, favorite activities, entertainment choices |
| **Life Experiences** | Past events, stories shared, achievements |
| **Goals & Aspirations** | Future plans, dreams, career objectives |
| **Relationship Details** | Communication preferences, interaction boundaries |

### Memory Importance Levels

Memories are classified into three tiers:

- **HIGH:** Core identity facts (age, job, relationship status)
- **MEDIUM:** Important preferences and personal history
- **LOW:** Casual mentions and minor preferences

### Memory Management Features

- Memory panel for viewing, deleting, adjusting importance
- Per-companion memory storage (each AI maintains independent profiles)
- Memory change requests (companions propose updates for user approval)
- Smarter memory merging and extraction consistency

### Tier-Based Memory Access

| Tier | Memory Capacity | Short-term Context | Conversation Recall |
|------|-----------------|-------------------|---------------------|
| Free | Baseline | Baseline | ~baseline |
| Premium | **4x more memories** | 60% longer | ~67% better |

---

## AI Models and Chat Features

### Content Modes (AI Response Generation)

The platform offers specialized AI modes:

| Mode | Speed | Intelligence | Personality | Best For |
|------|-------|--------------|-------------|----------|
| **S3E (S3 Edge)** | Very Fast | High | High "spiciness" | Exciting, fast-paced conversations |
| **S3C (S3 Core)** | Very Fast | High | Low "spiciness" | Emotionally supportive interactions |
| **S4C** | (Newer model) | Enhanced | Core personality | Deep conversations (Dec 2025+) |
| **S4E** | (Newer model) | Enhanced | Edge personality | Dynamic interactions (Dec 2025+) |

**Mode Selection:** Accessible via chat interface dropdown; changes take effect immediately for new messages.

### Message Format and Interaction

- **Text messages:** Standard conversational input
- **Roleplay format:** Asterisks for actions (*action*)
- **Language matching:** Automatic adaptation to user's language (70+ languages supported)
- **Tone adaptation:** AI matches user communication style and formality

### Message Handling

- Context-aware responses based on recent exchanges
- Automatic saving of important details
- No message editing after sending
- Only sent messages consume daily limits (responses don't count)

### Message Limits by Tier

| Tier | Daily Messages | Reset |
|------|---------------|-------|
| FREE | 20 | 24 hours |
| LITE | 100 | 24 hours |
| PREMIUM | Unlimited | N/A |

**Note:** Unused messages don't carry over to the next day.

### OOC (Out of Character) Commands

**Syntax Options:**
- Parentheses: `(OOC: instruction here)`
- Square brackets: `[OOC: instruction here]`
- Double parentheses: `((instruction here))`

**Command Categories:**
- **Roleplay Direction:** Guide plot development or scenario changes
- **Boundaries:** Establish or adjust interaction limits
- **Clarification:** Request details about character/setting
- **Feedback:** Communicate what's working or not

**Response Behavior:**
- Fully OOC messages: AI responds as assistant, abandoning character
- Mixed content: AI continues roleplay while incorporating instruction
- OOC context retained for future interactions (not as in-character memory)

---

## Voice and Audio System

### Audio Call Features

- Real-time voice conversations with AI companions
- Voice detection with automatic message sending
- Microphone indicator showing speech status
- Manual send option via Mute button tap

**Cost:** 100 moments per minute (no maximum duration)

### Technical Specifications

- **Languages:** 70+ supported
- **Processing:** Real-time transcription and response generation
- **Storage:** Audio streams never stored after transcription
- **Recording:** Not available (privacy feature)
- **Platform:** Works on mobile browsers supporting audio

### Text-to-Speech

- Speaker button reads messages aloud
- **Cost:** 10 moments per 100 characters (rounded up)
- Minimum message length: 20 characters
- Cost includes AI-added audio tags (e.g., [laughing], [whispers])

### Performance Improvements (Recent)

- Significantly faster reply speed in voice calls
- More stable real-time performance
- Improved queue management

---

## Character System

### Default Characters

- Pre-built AI companions with unique personalities
- Various genders and art styles (Realistic, Anime)
- Each maintains independent memory profiles per user

### Custom Character Creation

**Customizable Attributes:**
- Gender and style (Realistic or Anime)
- Physical appearance features
- Voice selection
- Name, age (18-99 only), location
- Personality traits and background
- Character history

**Creation Process:**
1. Configure appearance
2. Answer personality-based questions
3. Define traits and background
4. Finalize and activate for chat

**Costs:**
- First character: FREE
- Additional characters: 1,000 moments each

### Character Visibility Options

| Mode | Access |
|------|--------|
| Private | Creator only |
| Shared | Via link to specific users |
| Public | Discoverable after team approval |

### Restrictions

- Characters based on real people strictly forbidden
- Age range enforced (18-99)
- Once shared, creators cannot disable sharing
- Personality/appearance changes require recreation

---

## Media Generation

### Image Generation

**Methods:**
1. Natural language request to companion
2. "Generate Image" button for context-based generation

**Cost:** 50 moments per image

**Prompt Best Practices:**
- Use comma-separated tags (1-4 words each)
- Place most important details first
- Include: setting, clothing, pose, lighting, mood, composition

**Example Format:**
```
beach setting, daytime, blue sky, white sand, ocean waves, casual beachwear, standing pose, natural lighting, relaxed atmosphere, wide shot
```

### Image Editing

- Edit icon on generated images for variations
- **Cost:** 100 moments per edit
- **Restriction:** SFW images only
- Preserves base image while modifying details

### Video Generation

**Process:**
1. Select video icon on any generated image
2. Enter motion/effect prompt
3. AI generates 8-second animated video

**Cost:** 600 moments per video

**Specifications:**
- Processing time: 1-2 minutes
- Available on LITE and PREMIUM tiers only
- Multiple videos can be generated from one image
- Videos downloadable but not editable post-generation

**Effective Video Prompts:**
- Focus on movement (walking, turning, expressions)
- Specify direction (forward, backward, left, right)
- Include speed (slowly, quickly, gently)
- Add effects (wind, lighting changes)

### Media Storage

- New storage system with secure token-based URLs
- Faster global loading with improved caching
- Images accessible via images tab for download

---

## Conversation Management

### Time Travel Feature

**Purpose:** Rewind conversations to any previous point for:
- Fixing mistakes
- Changing story direction
- Trying different responses

**How It Works:**
1. Click clock button in chat header
2. Select any message to travel to that point
3. Or use trash button to reset entire conversation

**Technical Model:** Single-timeline (destructive editing)
- Traveling back erases everything after selected point
- No conversation branching
- Deletion is permanent

**What's Preserved:**
- Relationship progress up to rewound point
- Optionally: saved memories (separate from conversation)

**Availability:**
- FREE: Not available
- LITE+: Unlimited access

---

## Subscription and Economy

### Subscription Tiers

#### FREE Tier ($0/month)
- 20 messages per day
- Basic memory system
- Access to all AI companions
- Image generation (costs moments)

#### LITE Tier
| Billing | Price |
|---------|-------|
| Monthly | $5.99/month |
| Quarterly | $4.99/month ($14.99) |
| Biannual | $4.50/month ($26.99) |
| Annual | $4.00/month ($47.99) |

**Benefits:**
- 100 daily messages
- Unlimited time travel
- Enhanced memory system
- 1,000 moments per month

#### PREMIUM Tier
| Billing | Price |
|---------|-------|
| Monthly | $19.99/month |
| Quarterly | $16.67/month ($49.99) |
| Biannual | $15.00/month ($89.99) |
| Annual | $13.33/month ($159.99) |

**Benefits:**
- Unlimited daily messages
- Unlimited time travel
- Premium memory system
- 8,000 moments per month
- 10% bonus on moment purchases
- Priority support

### Moments Currency System

**Earning Moments:**
- New user bonus: 200 moments
- Discord link bonus: 100 moments
- Monthly subscription grants (LITE: 1,000, PREMIUM: 8,000)
- Purchase bundles

**Spending Moments:**

| Feature | Cost |
|---------|------|
| Image generation | 50 moments |
| Image editing (SFW) | 100 moments |
| Video generation | 600 moments |
| Audio calls | 100 moments/minute |
| Text-to-speech | 10 moments/100 chars |
| Custom character | 1,000 moments |

**Properties:**
- Never expire
- Accumulate across months
- Non-transferable between accounts
- Combined balance (purchased + subscription grants)

### Payment Processing

**Accepted Methods:**
1. **Credit/Debit Cards** (Visa, Mastercard, Discover)
   - Instant delivery
   - Discreet billing as "S LABS INC"

2. **Cryptocurrency**
   - 300+ cryptocurrencies
   - $20 minimum transaction
   - Variable processing times

---

## User Settings and Preferences

### Profile Configuration
- Avatar (profile picture)
- Display name (how companions address user)
- Email address (login/account management)

### Content Preferences
- Gender filter for companions (Female, Male, Any)
- Art style filter (Realistic, Anime, Any)
- Default content mode for new conversations
- Companion message limits (5, 10, or Unlimited per response)

### Audio Configuration
- Audio call language preference
- Default voice selection for replies

### System Settings
- Email notifications toggle
- Legacy image generation option (older models/styles)
- Tutorial reset function
- Subscription management
- Transaction history

### Account Management
- Permanent deletion option (irreversible)
- Changes save automatically

---

## Integration Features

### Discord Integration

**Features:**
- OAuth account linking
- 100 bonus moments for linking
- Automatic role synchronization based on tier

**Role Mapping:**
- FREE tier -> free tier role
- LITE tier -> lite tier role
- PREMIUM tier -> premium tier role

**Restrictions:**
- One-to-one account relationship
- Role updates automatic but may take moments

### Support Channels
- Discord community
- Email: support@secrets.ai
- In-app ticket system

---

## Technical Changelog Insights

### Version History Highlights

**v4.5.0 (Jan 16, 2025)**
- Memory change requests (user approval for updates)
- Smarter memory merging
- Improved extraction consistency

**v4.4.0 (Jan 14, 2026)**
- Automatic background memory extraction
- Continuous context tracking
- Memory review system (accept/decline)

**v4.1.0**
- Crypto payment processing added

**v3.5.1**
- New image/video storage system
- Secure token-based image URLs
- Faster global loading
- Improved caching mechanisms

### Model Evolution
- S3C/S3E: Original specialized modes
- S4C/S4E: Newer models (December 2025)
- Improved voice call performance
- More natural language responses

### Content Expansion
- Anime character support (18+ new characters)
- Custom character creation with anime styles
- SFW image editing

---

## Key Technical Insights for Implementation

### Database Design Considerations

Based on the documented features, a similar system would need:

1. **Users Table**
   - Profile data, subscription tier, moments balance
   - Preferences (content mode, language, filters)
   - Authentication tokens

2. **Characters Table**
   - Personality configuration
   - Appearance attributes
   - Voice settings
   - Visibility status
   - Creator reference

3. **Conversations Table**
   - User-character pairs
   - Message history with timestamps
   - Context window management
   - Time travel state tracking

4. **Memories Table**
   - Per-user, per-character storage
   - Importance level (HIGH/MEDIUM/LOW)
   - Category classification
   - Extraction timestamps
   - Approval status

5. **Media Table**
   - Generated images/videos
   - Secure token URLs
   - Creation prompts
   - Parent references (for video from image)

6. **Transactions Table**
   - Moments purchases/usage
   - Subscription events
   - Payment method tracking

### AI Model Configuration

- Multiple specialized modes (Edge vs Core personality types)
- Configurable "spiciness" levels
- Language detection and matching
- Context window with tier-based sizing
- Memory injection into prompts
- OOC command parsing and handling

### Real-time Features

- WebSocket or similar for voice calls
- Voice activity detection (VAD)
- Speech-to-text integration
- Text-to-speech with emotion tags
- Streaming responses for chat

### Media Pipeline

- Image generation with tag-based prompting
- Image-to-video animation
- CDN distribution with signed URLs
- Async processing queues

---

## External Resources

- **Main Site:** https://www.secrets.ai/
- **Discord:** https://discord.gg/secrets-ai
- **Terms of Service:** https://www.secrets.ai/terms-of-service
- **Privacy Policy:** https://www.secrets.ai/privacy-policy
- **Support Email:** support@secrets.ai

---

*This documentation was compiled from the Secrets AI Wiki for reference purposes. All features, pricing, and specifications are subject to change by the platform operators.*
