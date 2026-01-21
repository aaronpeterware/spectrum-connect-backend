# Spectrum Connect Training Data

This directory contains scraped content and processed training data for the Spectrum Connect AI coaching system and ElevenLabs voice agents.

## Directory Structure

```
training-data/
├── scraped-content/          # Raw scraped content from 50 authoritative sources
│   ├── 01-chop-romance-101.md
│   ├── 02-heyasd-dating-tips.md
│   ├── ... (50 files total)
│   └── 50-abilitymt-dating.md
├── processed/                # Processed and structured training data
│   ├── master-knowledge-base.md    # Combined knowledge base (1MB+)
│   ├── sources-index.json          # Categorized index of all sources
│   └── ai-system-prompt.md         # System prompt for AI coach
└── elevenlabs-scripts/       # ElevenLabs voice agent configurations
    ├── dating-coach-agent.json     # Main coaching agent
    ├── practice-date-agent.json    # Date simulation partner
    └── social-scenarios-agent.json # Social skills practice scenarios
```

## Data Sources Summary

**Total Sources:** 50 authoritative websites
**Total Content:** ~1MB (1,017,766 bytes)
**Categories:**

| Category | Count | Description |
|----------|-------|-------------|
| Dating Tips | 16 | General dating advice for autism spectrum |
| Flirting Skills | 5 | How to flirt and show romantic interest |
| Conversation Skills | 3 | Conversation techniques and practice |
| Relationship Advice | 8 | Building and maintaining relationships |
| Dating Coaches/Programs | 6 | PEERS method, UCLA program, coaching |
| Social Skills | 1 | General social skills resources |
| Dating Platforms | 11 | Dating apps and sites reviews |

## Key Knowledge Sources

### Research & Clinical
- Children's Hospital of Philadelphia (CHOP) - Romance 101
- Kennedy Krieger Institute - Relationships Guide
- UCLA PEERS Dating Program
- Organization for Autism Research (OAR)

### Professional Coaching
- IRL Social Skills
- Open Doors Therapy
- Anna Yusim MD - Dating Coach

### Community Resources
- Autism Parenting Magazine
- PA Autism (ASERT)
- Healthline & PsychCentral

### Dating Platforms
- Hiki App
- Aspie Singles
- Mattr
- Boo

## ElevenLabs Agents

### 1. Dating Coach Agent (`dating-coach-agent.json`)
Main AI coaching voice agent with scenarios for:
- First date preparation
- Asking someone out
- Small talk practice
- Flirting fundamentals
- Handling rejection
- Relationship communication

### 2. Practice Date Agent (`practice-date-agent.json`)
Roleplay partner for simulating dates:
- Coffee shop first date
- Casual dinner date
- Walk in the park date

Includes difficulty levels and feedback mode.

### 3. Social Scenarios Agent (`social-scenarios-agent.json`)
Practice partner for various social situations:
- Networking events
- House parties
- Hobby meetups
- Workplace lunch
- Meeting partner's friends
- Reconnecting with old friends

## Usage

### For AI Chat Training
1. Use `processed/ai-system-prompt.md` as the system prompt
2. Load `processed/master-knowledge-base.md` as knowledge context
3. Reference `processed/sources-index.json` for topic categorization

### For ElevenLabs Agents
1. Import agent configurations from `elevenlabs-scripts/`
2. Configure voice settings as specified
3. Deploy scenarios based on user needs

## Scraped: January 16, 2026
**Scraping Tool:** Jina AI Reader API
**Content License:** Educational/training use - original content remains with source sites
