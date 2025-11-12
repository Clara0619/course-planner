# Value Proposition Canvas – UQ Course Selection Assistant  

---

## VPC-1 Centralized Course Info Aggregator → CS-1: First-Year / Current Students  

**(v1 update title → VPC-1 Information Aggregation & Transparency)**  
*(Linked hypotheses: [HYP-1](./test_card.md#hypothesis-1-official-course-information-as-a-key-basis-for-student-subject-choices), [HYP-6](./test_card.md#hypothesis-6-course-profiles-dont-always-match-reality))*  

**(v1 update)** [HYP1](https://github.com/...#hyp-1) [HYP2](https://github.com/...#hyp-2) → **Accepted**  
[LC-1](https://github.com/...#learning-card-1-the-two-step-verification-process-in-course-selection)  
[LC-2](https://github.com/...#learning-card-2-the-demand-for-consolidated-and-transparent-information)  
**(v2 update)** 
[HYP7](https://github.com/COMP1100-7110-2025-s2/Wed_08am_Team_12/blob/main/Document/Iteration_3/Hypotheses.md#hyp-7-visual-presentation-is-an-effective-carrier-for-information-transparency)
[HYP10](https://github.com/COMP1100-7110-2025-s2/Wed_08am_Team_12/blob/main/Document/Iteration_3/Hypotheses.md#hyp-10-quantitative-workload-information-supports-decision-making-better-than-qualitative-labels)----`Accepted`
[LC-7](https://github.com/COMP1100-7110-2025-s2/Wed_08am_Team_12/blob/main/Document/Iteration_3/Learning_Card.md#learning-card-7-visual-presentation-as-transparency-catalyst)
[LC-10](https://github.com/COMP1100-7110-2025-s2/Wed_08am_Team_12/blob/main/Document/Iteration_3/Learning_Card.md#learning-card-10-quantitative-workload-data-drives-better-decisions)
 

---

### Customer Profile  

**Jobs**  
- Choosing the right courses  
- Planning semester workload effectively  
  V2 Add  Prefer structured, visual summaries that reduce interpretation effort (HYP-7)

**Pains**  
1. Official UQ course descriptions are vague and templated  
   - “The official description is too general. I still don’t know what to expect.”  
2. Cannot predict actual workload or teaching style  
   - “You don’t know which courses are difficult until you hear from seniors.”  
**`V1 Add`** 3. Students often rely on seniors or external forums (Reddit/Discord) to understand the real course experience  
**`V1 Add`** 4. Fear of blindly selecting unsuitable courses (“course traps”)  
**`V2 Add`**5. “Medium/Heavy” labels are considered vague and unhelpful → demand numeric data (HYP-10)

**Gains**  
1. Clear information about workload and weekly time commitment  
   - “It’d be amazing if someone told me how much reading or coding is needed per week.”  
2. Transparent comparison between theory-heavy and practical courses  
   - “Some courses say they're practical, but they end up all exams. That sucks.”  
**`V1 Add`** 3. A one-stop platform that aggregates official information and peer feedback  
**`V1 Add`** 4. Workload tags (light/heavy), teaching styles, and assessment types available in advance  
**`V2 Add`**5. Workload presented as numbers (e.g., "8–10 hrs/week, 3 assignments") with sample size and semester stamp (HYP-10)
**`V2 Add`** 6. Visual charts (pie/radar) preferred for comparing workload/assessment structure (HYP-7)

---

### Value Map  

**Products and Services**  
1. Platform combining official information with real student feedback  
2. Peer-reviewed course summaries  
**`V1 Add`** 3. Tags summarizing workload, difficulty, and recommendation level  
**`V2 Add`** 4. Visual dashboard: pie charts, radar charts for quick workload + assessment understanding (HYP-7)
**`V2 Add`**d 5. Timestamp + sample size shown alongside student-submitted data (HYP-10)

**Pain Relievers**  
1. Clear workload and difficulty labels  
2. Transparent assessment breakdown (exam-heavy vs. project-heavy)  
**`V1 Add`** 3. Reduce the need to search across multiple platforms and forums  
**`V2 Add`**4. Replaces vague tags with quantitative values (e.g., hours/week, task count) (HYP-10)
**`V2 Add`**5. Filter outdated data, flag reviews older than 2 years (LC-10)

**Gain Creators**  
1. Side-by-side course comparison tables (e.g., theory vs. practice)  
   **`V1 Update`** Added functions tested during Iteration 2:  
   - Workload tags (weekly hours, assignment amount, exam ratio)  
   - Difficulty rating (aggregated from peer feedback)  
   - Teaching style (theory/practical/mixed)  
   - Recommendation score (peer endorsements, suitable student types)  
2. Course combination suggestions (e.g., balance heavy and light courses)  
   **`V1 Update`** More systematic design:  
   - Smart course combination recommendations  
   - Avoid scheduling multiple intensive theory-heavy courses in one semester  
   - For career-driven students, recommend combinations such as “core + skill-based elective”  
**`V1 Update, verify goal`** Goal: Help students understand workload and risk *before* enrolment, reducing regret and inefficiency  
**`V2 Add`**- Visual-first interface helps students assess “fit” instantly using visual data (HYP-7)
**`V2 Add`**- “Transparency indicators” (sample size, data age, credibility vote count) support trust and faster decisions (HYP-10)

---

## VPC-2 Personalized Course Sequence → CS-2: Transfer / Non-typical Students  

**(v1 update title → VPC-2 Personalized Learning Pathways)**  
[HYP-2](./test_card.md#hypothesis-2-students-willingness-to-use-a-course-recommendation-app), [HYP-3](./test_card.md#hypothesis-3-course-sequence-advice-as-a-limited-guide-for-subject-selection)  

**(HYP v1 update)** [HYP3](https://github.com/...#hyp-3) [HYP4](https://github.com/...#hyp-4) → **Accepted**  
[LC3](https://github.com/...#learning-card-3-the-need-for-dynamic-and-adaptive-study-planning-graduation)  
[LC4](https://github.com/...#learning-card-4-personalization-driven-by-life-context-and-goals-timetable)  
**(HYP v2 update)** [HYP9](https://github.com/COMP1100-7110-2025-s2/Wed_08am_Team_12/blob/main/Document/Iteration_3/Hypotheses.md#hyp-9-time-conflict-detection-is-a-make-or-break-feature-for-the-path-planner)----`Accepted`
[LC-9](https://github.com/COMP1100-7110-2025-s2/Wed_08am_Team_12/blob/main/Document/Iteration_3/Learning_Card.md#learning-card-9-time-conflict-detection-as-core-planner-feature)
---

### Customer Profile  

**Jobs**  
1. Re-sequencing courses to fit unique study paths  
2. Avoiding graduation delays  
**`V1 Add`** 3. Balancing study with internships, breaks, or part-time work  
**`V2 Add`** 4. Want to preview and eliminate timetable conflicts proactively (HYP-9)

**Pains**  
1. UQ’s static study plans do not suit transfer cases  
   - “I transferred but the default plan doesn’t make sense anymore.”  
2. Conflicts with pre-requisites or co-requisites  
   - “I wanted to take advanced data analysis but it said I’m missing something I’ve done in another uni.”  
**`V1 Add`** 3. Existing systems struggle to process credit transfers or special cases  
**`V2 Add`** 4. Planning tools without conflict detection are considered unusable (HYP-9)

**Gains**  
1. Smart planning tools that adapt to personal academic history  
   - “If the system could just suggest the best order based on my background, that’d be great.”  
2. Flexible study paths: accelerated, internship-friendly, etc.  
   - “Some of us want to finish early for internships. The current plan doesn’t help.”  
**`V1 Add`** 3. Ability to set personal preferences (e.g., max workload, reserved time)  
**`V2 Add`** 4. Visual timeline with conflict-free validation to increase confidence (HYP-9)
---

### Value Map  

**Products and Services**  
1. Smart course planner  
2. Pre-requisite and co-requisite checker  
**`V1 Add`** 3. Credit tracking and graduation prediction  
**`V1 Add`** 4. Custom preference settings  
**`V2 Add`** 5. Conflict detection engine validates timetable + pre/co-req simultaneously (HYP-9)

**Pain Relievers**  
1. Flags potential errors or conflicts before enrolment  
2. Eliminates repeated back-and-forth with advisors  
**`V2 Add`** 3. Auto-suggests alternative paths when clashes or missing pre-reqs arise (HYP-9)

**Gain Creators**  
1. Visualization of multiple study paths (e.g., fastest, balanced, internship-ready)  
   **`V1 Update`** UQ credit and prerequisite policies aligned with goal-based path selection  
2. Drag-and-drop interface for sequence planning  
**`V2 Add`** 3. “No conflict badge” shown for validated plans to reinforce usability (HYP-9)
---

## VPC-3 Workload Transparency Labels → CS-1 & CS-2  

*(Linked hypotheses: [HYP-6](./test_card.md#hypothesis-6-course-profiles-dont-always-match-reality))*  
**(HYP v1 update)** [HYP3](https://github.com/...#hyp-3) [HYP4](https://github.com/...#hyp-4) → **Accepted**  
[LC3](https://github.com/...#learning-card-3-the-need-for-dynamic-and-adaptive-study-planning-graduation)  
[LC4](https://github.com/...#learning-card-4-personalization-driven-by-life-context-and-goals-timetable)  
**(HYP v2 update)** [HYP10](https://github.com/COMP1100-7110-2025-s2/Wed_08am_Team_12/blob/main/Document/Iteration_3/Hypotheses.md#hyp-10-quantitative-workload-information-supports-decision-making-better-than-qualitative-labels)----`Accepted`
[LC-10](https://github.com/COMP1100-7110-2025-s2/Wed_08am_Team_12/blob/main/Document/Iteration_3/Learning_Card.md#learning-card-10-quantitative-workload-data-drives-better-decisions)


---

### Customer Profile  

**Jobs**  
1. Planning total semester workload  
2. Balancing study, work, and personal life  
**`V2 Add`** 3. Compare workload between multiple shortlisted courses quickly using numbers

**Pains**  
1. Assessment format unclear in official course descriptions  
   - “They said it’s ‘project-based’, but it was just one small group task and final exam.”  
2. No visibility into assignment/exam weighting  
   - “I didn’t know it was 60% final until after the course started.”  
**`V1 Add`** 3. Feedback from social platforms is often inaccurate or outdated 
**`V2 Add`** 4. Labels like "Heavy" or "Medium" are seen as unhelpful and subjective (HYP-10)

**Gains**  
1. Reliable workload information to plan time effectively  
   - “Some courses clash with part-time work. I need to know that in advance.”  
2. A trusted and centralized data source  
   - “I trust students more than official blurbs.”  
**`V2 Add`** 3. Up-to-date, numeric, sample-backed metrics: e.g. "8–10 hrs/week (n=67, 2024-S1)" (HYP-10)

---

### Value Map  

**Products and Services**  
1. Crowdsourced workload database  
**`V1 Update`** 1.More systematic structured workload tagging system  
**`V2 add`**2. Visual workload breakdown (weekly hours + task type ratios)
**`V2 Add`**3. Timestamp and sample size metadata displayed for transparency (HYP-10)
**`V2 Add`**4. Comparison mode: show side-by-side workload for up to 3 courses

**Pain Relievers**  
1. Clear breakdown of assignments, quizzes, group work, and exams,  
   **`V1 Update`** including frequency and difficulty  
2. Graphs and tables to visualize weekly workload  
**`V2 Add`** 3. Removes ambiguity by replacing qualitative labels with numbers and concrete examples (HYP-10)
**`V2 Add`** 4. Automatically flags and downranks outdated (>2 years) or extreme-value data

**Gain Creators**  
**`V1 Update`** More specific solutions:  
1. Data verified by multiple students, with outlier filtering  
2. Updated each semester to reflect the latest course structure  
**`V1 Add`** 3. Ability to compare workloads across courses for better time and energy planning  
**`V2 Add`**4. Embedded alerts like “3 intensive courses selected” help balance term plan

---

## VPC-4 Career-Oriented Course Mapping → CS-3: Career-Driven Students  

*(Linked hypotheses: [HYP-2](./test_card.md#hypothesis-2-students-willingness-to-use-a-course-recommendation-app), [HYP-4](./test_card.md#hypothesis-4-electives-can-shape-students-careers))*  
**`V1 Update`** Related to Iteration 2’s HYP-6  

**Combined scope → VPC-4 & VPC-5 Career-Oriented Course Mapping & Experience-Guided Elective Selection**  

**`V1 Add HYP`** [HYP5](https://github.com/...#hyp-5) → **Accepted (Problem Validated)**  
[LC5](https://github.com/...#learning-card-5-the-skill-gap-between-core-curriculum-and-career-readiness)  
[HYP6](https://github.com/...#hyp-6) → **Accepted**  
[LC6](https://github.com/...#learning-card-6-the-profound-impact-of-electives-on-future-trajectories)  
**(HYP v2 update)** [HYP8](https://github.com/COMP1100-7110-2025-s2/Wed_08am_Team_12/blob/main/Document/Iteration_3/Hypotheses.md#hyp-8-explainability-of-recommendations-is-a-key-mechanism-for-building-trust)
[HYP11](https://github.com/COMP1100-7110-2025-s2/Wed_08am_Team_12/blob/main/Document/Iteration_3/Hypotheses.md#hyp-11-senior-student-insights-is-the-most-effective-content-module-for-building-trust)
[HYP12](https://github.com/COMP1100-7110-2025-s2/Wed_08am_Team_12/blob/main/Document/Iteration_3/Hypotheses.md#hyp-12-career-mapping-requires-specificity-rather-than-generality-to-drive-action)----`Accepted`
[LC-8](https://github.com/COMP1100-7110-2025-s2/Wed_08am_Team_12/blob/main/Document/Iteration_3/Learning_Card.md#learning-card-8-explainable-recommendations-build-trust)
[LC-11](https://github.com/COMP1100-7110-2025-s2/Wed_08am_Team_12/blob/main/Document/Iteration_3/Learning_Card.md#learning-card-11-senior-student-insights-as-trust-anchor)
[LC-12](https://github.com/COMP1100-7110-2025-s2/Wed_08am_Team_12/blob/main/Document/Iteration_3/Learning_Card.md#learning-card-12-specific-career-mapping-drives-action)
---

### Customer Profile  

**Jobs**  
1. Aligning course choices with future careers  
2. Learning job-relevant skills  
**`V1 Add`** 3. Strategically selecting courses to boost employability or prepare for postgraduate study  
**`V2 Add`** 4. Seek clarity on which course builds which specific skill (e.g., data viz, project mgmt) (HYP-12)
**`V2 Add`** 5. Rely on authentic peer experiences to guide elective choice and confirm relevance (HYP-11)

**Pains**  
**`V1 Update`** Related to HYP-6:  
- Official course descriptions rarely mention skills or career value  
- Uncertainty about how course content translates into job readiness  
- No clear guidance on which electives support career development  
- Alumni advice scattered across forums and hard to access 
**`V2 Add`**  - Generic labels like "suitable for analyst roles" are dismissed as vague/filler (HYP-12)
**`V2 Add`** - No explanation → no trust: students ignore recommendations without reason shown (HYP-8)
**`V2 Add`** - Without credible identity markers, reviews lose value; anonymous comments feel risky (HYP-11)

**Gains**  
1. Clear explanation: “This course → These skills → These jobs”  
   - “Tell me that if I take this and this, I can work as a data analyst.”  
2. Multi-course pathway suggestions toward specific goals  
   - “I want a path, not just a single course recommendation.”  
**`V1 Add`** 3. Structured alumni insights showing which courses helped in real jobs or graduate studies 
**`V2 Add`**4. Trustable course suggestions that show trigger logic (e.g., “You selected UI/UX + career in Product”) (HYP-8)
**`V2 Add`**5. Timestamped, “helpfulness” voted, ranked feedback per course improves signal-to-noise (HYP-11) 

---

### Value Map  

**Products and Services**  
1. Skill-to-course-to-job mapping  
2. Reverse pathway planner (career goal → recommended courses)  
**`V1 Add`** 3. Verified alumni experience and elective impact stories  
**`V2 Add`** 4. Explainability engine showing reason + data source + trigger context per recommendation (HYP-8)
**`V2 Add`** 5. Career bundle templates: e.g., “UX path: COMP1100 + DES1002 + UX Internship” (HYP-12)
**`V2 Add`** 6. Structured review system (only enrolled/completed students can post)
**`V2 Add`** 7. Peer insight dashboard with credibility filters: timestamps, “helpful” ranking (HYP-11)

**Pain Relievers**  
1. Justified course suggestions linked to skills and job titles  
2. Career-related tags (e.g., “good for consulting”)  
**`V1 Add`** 3. Reduce uncertainty and blind choices when selecting electives  
**`V2 Add`** 4. Link every course to job responsibility (e.g., “COMP3702 → model tuning → data science role”)
**`V2 Add`** 5. System auto-hides reviews older than 2 years or marked “not helpful” by peers (HYP-11)

Gain Creators

**Gain Creators**  
1. Multi-course bundle simulator  
2. Shows how course combinations prepare students for specific roles (e.g., UX designer, Data Scientist)  
**`V1 Add`** 3. Combines alumni experiences with system logic to provide confident, structured guidance  
**`V2 Add`**  4. Recommender transparency builds trust: visible rule + rationale per course (HYP-8)
**`V2 Add`**  5. Motivation to act increases when students see concrete course-to-career bridges (HYP-12)
**`V2 Add`** 6. Senior stories become trust anchors that reinforce the rest of the platform’s credibility (HYP-11)
