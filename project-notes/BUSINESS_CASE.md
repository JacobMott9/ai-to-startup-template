# Business case

## 1. The idea

- **Customer:** TeeMates serves recreational golfers who want to play regularly but struggle to find partners—especially people who have moved to a new city, students at a new school, or golfers whose friends have left the game. With compatible groups, they might play 10 to 20 more rounds per season.

- **Problem:** A round needs three or four people compatible in skill, location, schedule, and course preference. Golfers currently text friends, join leagues with fixed nights, or book solo and hope to be paired with players of similar skill. A large skill gap can slow the round and spoil it for everyone. Missed rounds also affect courses because an unsold tee time is perishable inventory.

- **Solution:** TeeMates matches golfers by handicap, availability, and preferred courses, then helps groups settle on a tee time. The prototype’s flow is to set up a profile, find nearby golfers, and connect with compatible matches. This structured matching avoids searching through posts.

- **Revenue:** The prototype simulates freemium membership. Free users have a limited number of match requests; paid membership unlocks unlimited matches, saved groups, and priority matching. The free tier builds the network, while paid features and potential course fees capture value from those who benefit most.

## 2. Where IT creates value

TeeMates changes activities in the value chain. In **marketing and sales for golfers**, it replaces the pro-shop shuffle and word of mouth with a filtered way to find compatible players, differentiating the service through relevant matches. In **service and operations for courses**, it can combine individual requests into a group that fills the tee sheet. Software can scale across regions, but matching value depends on local density.

- **Distribution channels:** TeeMates can become a channel that delivers groups rather than individual booking requests, which may be more valuable to a course.
- **Data:** Each match can provide information about who plays well together, who shows up, and when demand peaks.
- **Switching costs:** Play history, saved foursomes, and reputation would take time to rebuild on another service.

## 3. Network effects

**Type of market.** At launch, TeeMates is a one-sided market with direct, same-side network effects: golfers match with other golfers. Courses could become a second side through partnerships, creating cross-side effects. However, the product can work without course partnerships, so TeeMates is not a full two-sided platform at launch.

**Where the extra value comes from.** This is more than “more users, more revenue,” or scale: local growth improves match probability and quality. A 12-handicap golfer seeking a Saturday morning round within 20 minutes of home needs enough users in that specific slice of the network. With 10 local users, a good match is unlikely; with 500, it is more likely, and filters can be more selective. Golfers in another province add little value, so density must be built region by region.

**Solving the empty-network problem.**

- Launch in one tightly defined geography with a handful of courses.
- Partner with courses to promote TeeMates to solo tee-time bookers who need a group.
- Run launch events, such as a “Find Your Foursome” night, so early users can meet potential playing partners in person.
- Expand to a new region only once the current one reliably produces matches, so users are less likely to encounter an empty network.

**Where the prototype shows it.** The Explore page presents nearby golfers and their compatibility. As the local pool grows, visitors see more options and the feature becomes more useful, illustrating the network effect.

## 4. Can it be copied? (the moat question)

Anyone with an AI tool can rebuild the website in a weekend, and filtering by handicap and location is easy to replicate. The defensible resources are real-world data, density, partnerships, and reputation, assessed against VRIN (valuable, rare, hard to imitate, and well-organized):

1. **Match outcome and reliability data.** TeeMates could accumulate verified handicaps, show-up rates, “would play again” ratings, and pairing outcomes.
   - **Valuable:** It can predict which pairings work in practice, not just on paper.
   - **Rare:** It only exists after real rounds through the platform; competitors cannot simply buy an equivalent history.
   - **Hard to imitate:** Golf is seasonal in Nova Scotia (roughly May to October), limiting a rival’s learning opportunities. A copycat can see the features but not necessarily why matches work.
   - **Organized:** The data can inform matching and reputation.
2. **Local density.** Once a region has enough golfers, new users can get matches more quickly and may recommend the service to others. This is **valuable** because it improves match availability, **rare** when a local market has only one dense network, and **hard to imitate** because golfers may be reluctant to leave a working network for an empty one. Regional launch plans and matching tools would help TeeMates organize and benefit from that density.
3. **Course partnerships and exclusive off-peak inventory.** These are **valuable** to golfers and courses, and can be **rare** when inventory is exclusive. They are **hard to imitate** because each course relationship requires time, trust, and negotiation. A dedicated partner dashboard and account manager would help TeeMates organize and maintain these relationships.
4. **Reputation and play history.** Profiles, ratings, and saved groups are **valuable** for choosing reliable partners and can become **rare** as a trusted, locally established history. They create **switching costs** because they cannot simply be transferred to another service. A competitor would need time and real rounds to imitate this history; moderation, reporting, and reputation features would let TeeMates use it.

The biggest threat is an existing tee-time booking platform adding a “find partners” feature. It could reach golfers faster than TeeMates, but it would not immediately have the same pairing data or local trust; building those may require at least one or two seasons per region. The threat is real. TeeMates’ moat is medium at launch and can become stronger only if local density and data build before a large competitor reacts.

**What gets better with age?** Match data, local density, and switching costs. TeeMates does not rely on its brand or algorithm becoming stronger on their own.

## 5. Cloud and operations

A real version would need user accounts with email and age verification; a database for profiles, availability, ratings, and match history; a matching service; email, SMS, and push notifications; payments; integrations with course booking systems; and moderation and reporting tools.

- **SaaS:** Use services for non-differentiating needs such as authentication, payments, email and SMS, analytics, and support. This avoids handling sensitive payment-card details directly.
- **PaaS:** Use a managed database and app-hosting platform that lets a small team scale automatically during busy summer weekends.
- **IaaS:** Consider infrastructure for custom matching models later, if scale makes it more cost-effective.

**Risks of relying on the cloud.** Vendor lock-in and price changes can leave TeeMates dependent on one provider. Outages on Saturday mornings, during peak booking times, could cost bookings and trust. A course booking system could fail or start charging for access, breaking an important integration. Data held by a foreign provider still needs to comply with Canada’s PIPEDA.

**Mitigation.** Use portable tools, maintain backups outside a single provider, and keep control of the matching data and logic. Design integrations so that a provider or course-system change does not prevent golfers and courses from continuing to use core booking features. Self-hosted or portable alternatives can help keep data and course-related operations under TeeMates’ control.

## 6. Risks and ethics

- **Personal safety:** Users may spend four hours with people they do not know. Let users choose group preferences, including beginner and women-only groups. Other safeguards could include meeting at public courses, verifying profile information, rating and blocking users, one-tap reporting, and offering beginner and women’s groups.
- **Personal data and location:** If profiles are public, others may infer a user’s location and when they plan to play. TeeMates should encrypt data, collect only what it needs, limit the visibility of sensitive details, and allow users to delete their data.
- **Exclusion and fairness:** Skill matching could make beginners feel excluded and reinforce the perception that golf is exclusive. TeeMates could offer beginner groups and regularly audit matching rules and their effects to check that they are not unnecessarily excluding people, including through proxies for protected characteristics.
- **Reliability and no-shows:** A reliability score, reminders, and proportionate penalties could help address users who regularly fail to show up.
- **Harmful use:** Because golf can be associated with gambling, TeeMates should verify that users meet the legal age requirements for any gambling-related features or activities it supports.
- **Societal impact:** TeeMates could reduce loneliness for people new to an area. The service should minimize unnecessary time spent in the app rather than optimize for engagement. Success should be measured by rounds of golf played.


