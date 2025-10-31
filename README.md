# RolyPolly - Curiosity Crowdsourced

## Project Overview

RolyPolly is a data-driven polling and discussion platform that combines the engagement of Reddit with structured, explorable data. Users can ask questions via polls, explore aggregated data with demographic filtering, and share data-driven conclusions.

**Tagline:** Curiosity Crowdsourced

---

## Core Concepts

### Content Types

1. **Question Cards (Parents)**
   - Polling questions that collect structured data
   - Types: Ratings (1-10 scale), Rankings (ordered/unordered lists), Multiple Choice
   - Each card has Discussion and Data tabs
   - Can have multiple child Conclusion cards

2. **Conclusion Cards (Children)**
   - Data-driven insights derived from Question cards
   - Must link to one or more parent Question cards at creation
   - Can embed saved "Views" (custom data visualizations)
   - Live independently in feed but show relationship to parent

3. **Views**
   - Saved, shareable data visualizations created from the Data Explorer
   - Can be filtered by demographics
   - Embeddable in Conclusion cards
   - Sharable via direct links

### Organization

- **Rollydex**: Main feed (FYP - For You Page)
- **Subreddits**: Topic-based communities (like Reddit)
- **Hashtags**: Cross-community tagging system
- **Cross-posting**: Cards can exist in multiple subreddits

---

## User Flow

### Discovery & Exploration

1. User opens app → lands on **Rollydex (FYP)**
2. Scrolls through mix of Question and Conclusion cards
3. Can navigate to specific subreddits or use Explorer

### Explorer (Search)

1. Tap "Explorer" in bottom navigation
2. See Google-style search page with:
   - Centered search bar
   - Trending searches below
3. Search for topic (e.g., "Best PS5 games")
4. See relevant existing cards

### Responding to Questions

**Card Page Structure:**
```
[Card Header - Question Title]

┌─────────────────────────────────────┐
│  RESPOND SECTION (expanded)         │
│  [Input fields based on card type]  │
│  [Submit Button]                    │
└─────────────────────────────────────┘

After submission, collapses to:
┌─────────────────────────────────────┐
│  ✓ You responded • [Edit] ▼         │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│  DISCUSSION SECTION                 │
│  💬 Comment threads (Reddit-style)  │
│  ├─ Top-level comments              │
│  ├─ Nested replies                  │
│  └─ Upvotes, sorting options        │
│                                     │
│  CONCLUSIONS FROM THIS DATA         │
│  [Child conclusion cards listed]    │
└─────────────────────────────────────┘

[Tab: Data]
- Aggregated results visualization
- Demographic filters
- Ability to create and save Views
```

### Card Types & Response UI

**Rating Cards:**
- Question: "Rate the iPhone 15"
- Response: Slider or number input (1-10 or custom range)

**Ranking Cards:**
- Question: "Best PS5 games?"
- Settings: Order matters (1-10) OR Unordered top 10
- Response: Multiple text input fields (10 boxes)
- Users type in their answers
- Backend handles fuzzy matching for normalization

**Multiple Choice:**
- Question: "Which console do you prefer?"
- Response: Radio buttons or checkboxes

### Data Exploration

**Data Tab Features:**
- Simple, clean visualizations (bar charts, pie charts, line graphs)
- Demographic filters:
  - Age ranges
  - Location (country, state, city)
  - Gender
  - Custom demographic fields (gaming platforms owned, etc.)
- Real-time filter updates
- Save View button → creates shareable visualization
- Export data option (CSV)

### Creating Conclusions

1. User finds interesting insight in data
2. Clicks "Create Conclusion"
3. Must link to parent Question card(s)
4. Can embed saved Views as evidence
5. Write analysis/insight text
6. Post to subreddits with hashtags
7. Conclusion appears in feed AND under parent card's discussion

---

## Technical Architecture

### Tech Stack (Recommended)

**Frontend:**
- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Charts:** Recharts or Chart.js
- **State Management:** React Context + hooks (or Zustand for complex state)
- **Forms:** React Hook Form

**Backend:**
- **Runtime:** Node.js
- **Framework:** Next.js API routes (or separate Express.js)
- **Database:** PostgreSQL (structured data, relationships)
- **ORM:** Prisma
- **Authentication:** NextAuth.js or Clerk
- **File Storage:** AWS S3 or Cloudflare R2 (for future image uploads)

**Data Processing:**
- **Fuzzy Matching:** fuzzball.js or string-similarity library
- **Text Normalization:** Custom middleware for cleaning responses

**Infrastructure:**
- **Hosting:** Vercel (Next.js) or Railway
- **Database Hosting:** Supabase or Neon
- **CDN:** Vercel Edge or Cloudflare

### Database Schema (High-Level)

**Users**
```
id, username, email, password_hash, created_at
age_range, location_country, location_state, location_city
custom_demographics (JSON)
```

**Cards** (polymorphic for Questions and Conclusions)
```
id, type (question|conclusion), author_id
title, description, card_type (rating|ranking|multiple_choice)
subreddit_ids (array), hashtags (array)
parent_card_ids (for conclusions, array of question IDs)
created_at, updated_at, upvotes
settings (JSON: order_matters, scale_min, scale_max, etc.)
```

**Responses**
```
id, card_id, user_id
response_data (JSON: flexible structure per card type)
demographics_snapshot (JSON: user's demographics at time of response)
created_at
```

**Comments**
```
id, card_id, user_id, parent_comment_id
content, upvotes, created_at
```

**Views** (Saved Data Visualizations)
```
id, card_id, creator_id
name, description
filters (JSON: demographic filters applied)
visualization_config (JSON: chart type, data settings)
created_at, share_count
```

**Subreddits**
```
id, name, description, icon_url
member_count, created_at
```

### Key Features to Implement

**Phase 1: MVP**
- [ ] User authentication (signup, login, profile)
- [ ] Create Question cards (Rating and Ranking types)
- [ ] Respond to Question cards
- [ ] Basic data aggregation and display (simple bar charts)
- [ ] Discussion threads (comments, nested replies)
- [ ] Upvoting for cards and comments
- [ ] Rollydex feed (chronological to start)
- [ ] Basic search functionality
- [ ] Subreddit creation and organization

**Phase 2: Data & Conclusions**
- [ ] Demographic profile fields for users
- [ ] Data Explorer with filtering by demographics
- [ ] Create and save Views
- [ ] Create Conclusion cards
- [ ] Parent-child card relationships
- [ ] Embed Views in Conclusions

**Phase 3: Polish & Growth**
- [ ] Algorithmic FYP feed
- [ ] Trending searches
- [ ] Hashtag system
- [ ] Cross-posting
- [ ] Fuzzy matching for ranking responses
- [ ] Data export (CSV)
- [ ] Sharing functionality (share cards, views)
- [ ] Notifications

**Phase 4: Seed Data**
- [ ] Reddit poll scraper
- [ ] Import tool for external polling data
- [ ] AI-generated seed questions
- [ ] Admin panel for content moderation

---

## Development Setup

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or pnpm

### Initial Setup

```bash
# Clone repository
git clone <repo-url>
cd rolypolly

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Fill in database URL, auth secrets, etc.

# Set up database
npx prisma migrate dev
npx prisma generate

# Run development server
npm run dev
```

### Environment Variables

```
DATABASE_URL=postgresql://...
NEXTAUTH_SECRET=...
NEXTAUTH_URL=http://localhost:3000
```

---

## Folder Structure

```
/rolypolly
├── /app                    # Next.js app directory
│   ├── /(auth)            # Auth pages (login, signup)
│   ├── /(main)            # Main app pages
│   │   ├── page.tsx       # Rollydex (FYP)
│   │   ├── /explorer      # Search page
│   │   ├── /card/[id]     # Card detail page
│   │   ├── /r/[subreddit] # Subreddit pages
│   │   └── /user/[username] # User profiles
│   ├── /api               # API routes
│   │   ├── /cards
│   │   ├── /responses
│   │   ├── /comments
│   │   └── /views
│   └── layout.tsx
├── /components            # React components
│   ├── /cards            # Card components
│   ├── /data-explorer    # Data visualization
│   ├── /comments         # Discussion threads
│   └── /ui               # shadcn/ui components
├── /lib                  # Utilities
│   ├── /db               # Database client
│   ├── /fuzzy-match      # Text normalization
│   └── /utils            # Helper functions
├── /prisma
│   └── schema.prisma     # Database schema
└── /public
```

---

## Design Guidelines

### Visual Style
- Clean, minimal interface (Google/Reddit-inspired)
- Emphasis on data visualization clarity
- Mobile-first responsive design
- Light and dark mode support

### Color Palette (Suggested)
- Primary: Blue/Teal (data/trust theme)
- Secondary: Orange/Coral (engagement/energy)
- Neutral: Grays for text and backgrounds
- Success: Green for upvotes, completed responses
- Data: Use distinct colors for chart categories

### Typography
- Headers: Bold, clear (Inter, Geist, or similar)
- Body: Readable (system font stack)
- Data: Monospace for numbers/statistics

---

## API Endpoints (Initial)

### Cards
- `GET /api/cards` - Get feed of cards (with pagination, filters)
- `GET /api/cards/:id` - Get single card with responses aggregated
- `POST /api/cards` - Create new card
- `PUT /api/cards/:id` - Update card
- `POST /api/cards/:id/upvote` - Upvote a card

### Responses
- `POST /api/cards/:id/respond` - Submit response to a card
- `PUT /api/responses/:id` - Edit user's response
- `GET /api/cards/:id/data` - Get aggregated data with filters

### Comments
- `GET /api/cards/:id/comments` - Get comments for a card
- `POST /api/cards/:id/comments` - Create comment
- `POST /api/comments/:id/reply` - Reply to comment
- `POST /api/comments/:id/upvote` - Upvote comment

### Views
- `POST /api/views` - Save a data view
- `GET /api/views/:id` - Get a saved view
- `GET /api/cards/:id/views` - Get all views for a card

### Subreddits
- `GET /api/subreddits` - List subreddits
- `POST /api/subreddits` - Create subreddit
- `GET /api/subreddits/:name/cards` - Get cards in subreddit

---

## Fuzzy Matching Logic

For Ranking cards, user-submitted text needs normalization:

```javascript
// Example normalization pipeline
function normalizeResponse(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s]/g, '') // Remove punctuation
    .replace(/\s+/g, ' '); // Normalize whitespace
}

// Fuzzy matching to group similar responses
function findBestMatch(input, existingResponses) {
  // Use Levenshtein distance or similar
  // Return matched response or null if no close match
}
```

**When aggregating data:**
1. Normalize all responses
2. Group by fuzzy matches (e.g., 85%+ similarity)
3. Use most common variant as display name
4. Show "also known as" in data explorer if helpful

---

## Seed Data Strategy

### Reddit Poll Scraper
- Use Reddit API or PRAW (Python Reddit API Wrapper)
- Target subreddits: r/gaming, r/movies, r/food, r/AskReddit
- Extract poll questions and vote counts
- Convert to RolyPolly Question cards
- Tag with [Imported] badge

### Manual Seed Questions
- Create 50-100 trending topic questions across categories:
  - Gaming: "Best PS5 games?", "Rate Baldur's Gate 3"
  - Movies: "Best films of 2024?", "Rank Marvel movies"
  - Food: "Best pizza toppings?", "Rate different cuisines"
  - Tech: "iPhone vs Android?", "Best productivity apps?"

### Synthetic Responses (Temporary)
- Generate 10-20 realistic responses per seed question
- Use AI or manually create
- Mark clearly or phase out as real users join

---

## Success Metrics

**Engagement:**
- Daily active users (DAU)
- Cards created per day
- Responses submitted per card
- Time spent in Data Explorer

**Content Quality:**
- Conclusion cards created
- Views saved and shared
- Discussion thread depth
- Upvote ratios

**Growth:**
- User signups
- Retention (7-day, 30-day)
- Subreddit growth
- Viral card shares

---

## Future Considerations

- **Mobile apps:** React Native or native iOS/Android
- **Real-time updates:** WebSockets for live poll results
- **Gamification:** Badges, reputation points, achievements
- **Premium features:** Advanced analytics, data exports, ad-free
- **Partnerships:** Brand polling, market research integrations
- **AI insights:** Auto-generated conclusions from data patterns
- **Internationalization:** Multi-language support

---

## Getting Started with Development

1. **Set up the project:** Follow Development Setup above
2. **Start with auth:** Implement user registration and login
3. **Build Card creation:** Start with Rating cards (simplest)
4. **Add response submission:** Let users answer questions
5. **Create feed:** Display cards in Rollydex
6. **Implement comments:** Reddit-style discussion threads
7. **Add Data Explorer:** Simple bar charts with basic filtering
8. **Build Conclusions:** Link conclusions to questions
9. **Polish UI:** Make it clean and intuitive
10. **Seed initial data:** Import or create seed questions

---

## Questions or Clarifications

- How should upvoting algorithm work? (Reddit-style hot/top/new)
- Should users be able to follow other users?
- Moderation system for inappropriate content?
- Rate limiting for card creation to prevent spam?
- Allow anonymous responses vs. require login?

---

## Contact & Resources

- **Project Owner:** [Your name/contact]
- **Design Mockups:** [Link to Figma/designs]
- **GitHub Repo:** [Link]
- **Discord/Slack:** [Team communication]

---

**Let's build RolyPolly and make curiosity crowdsourced! 🎲**
