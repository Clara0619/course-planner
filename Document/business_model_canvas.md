# Business Model Canvas – UQ Course Selection Assistant

## 1. Customer Segments (CS)

**CS-1 New / Current Students (Undergrad/Postgrad, incl. international)**  
- Care most about enrolling in the right courses without missing pre-/co-requisites and without being overwhelmed by unexpected workload mid-semester.  
- Typical flow: read [official course profiles/outlines](https://my.uq.edu.au/programs-courses/) for basics and timing → verify “real workload” and teaching style with seniors, peer groups, or social platforms.  
- Core pain: official info is too high-level to predict assignment cadence, exam weightings, and group work intensity, creating a gap between plans and reality. Interviews repeatedly mentioned “check official first, then ask peers,” confirming the need for aggregation plus trustworthy peer insight.  

**CS-2 Students Changing Discipline / Cross-track / Non-standard Progression**  
- Need stronger personalization: some aim to accelerate, others slow down due to internships or part-time work, some explore cross-disciplinary interests or pivots.  
- Pains: rigid [recommended study plans](https://my.uq.edu.au/programs-courses/) (faculty sequences), insufficient flexibility, frequent pre-req and timetable conflicts. Small mistakes can delay graduation and add cost.  
- Interviews consistently voiced a desire to “reorder around internship or interests,” showing that personalized path-planning respecting individual constraints can improve experience and decision efficiency.  

**CS-3 Career-oriented Students (incl. taught Master’s)**  
- Treat courses as bridges to skills and roles, want clear mapping from learning to jobs.  
- Open to recommendation tools only if explainable: why a course fits, which skill it adds, and how it links directly to job responsibilities.  
- Without explanation, trust is low. Interviews showed adoption only if the tool clearly articulates “course → skills → roles.”  
- Related resources: [UQ Career Services](https://careerhub.uq.edu.au/). 
---

## 2. Value Propositions (VP)

**VP-1 One-stop Course Intelligence Aggregation**  
- Place official profiles/outlines alongside student-reported, tag-based experience in one view—“authoritative data + peer voice.”  
- Students quickly grasp workload, teaching style, tools, assessment structure, reducing time spent chasing answers.  
- Addresses the pain that official info lacks specificity and helps newcomers set realistic expectations.  
- (Linked hypotheses: [HYP-1](./test_card.md#hypothesis-1-official-course-information-as-a-key-basis-for-student-subject-choices), 
[HYP-6](./test_card.md#hypothesis-6-course-profiles-dont-always-match-reality))




**VP-2 Personalized Sequencing & Study Path Planning**  
- On top of the official sequence, add pre-/co-req validation, clash detection, workload estimation to auto-generate adjustable paths.  
- Supports acceleration, cross-track electives, internship-aligned reordering, offering options with trade-off notes.  
- Students make plans fitting goals and constraints without breaking faculty rules, reducing graduation risk and email back-and-forth.  
<<<<<<< HEAD
- (Linked hypotheses: [HYP-2](./test_card.md#hypothesis-2-students-willingness-to-use-a-course-recommendation-app), 
[HYP-3](./test_card.md#hypothesis-3-course-sequence-advice-as-a-limited-guide-for-subject-selection))
=======
- (Linked hypotheses: [HYP-2](./test_card.md#hyp-2-students-willingness-to-use-a-course-recommendation-app), 
[HYP-3](./test_card.md#hyp-3-course-sequence-advice-as-a-limited-guide-for-subject-selection))
>>>>>>> 7792041944bc3a76b736b7a60bbc227d1a7d27a8

  

**VP-3 Real Workload & Assessment-Style Labels**  
- Standardized labels: assignment/exam/project ratios, heavy group work, practice vs theory leaning, common toolchains.  
- Lightweight moderation/correction loop keeps labels reliable.  
- Students can estimate effort before enrolling and balance study with work, avoiding surprises mid-semester.  
<<<<<<< HEAD
- (Linked hypotheses: [HYP-6](./test_card.md#hypothesis-6-course-profiles-dont-always-match-reality))
=======
- (Linked hypotheses: [HYP-6](./test_card.md#hyp-6-course-profiles-dont-always-match-reality))
>>>>>>> 7792041944bc3a76b736b7a60bbc227d1a7d27a8

**VP-4 Career Mapping & Explainable Recommendations**  
- Build a course → skill → role map around target positions.  
- Every recommendation includes reasons: pre-req chains, skill gaps, role responsibility match, and capability bundles.  
- Explainability is key to trust and helps students choose among multiple viable paths.  
<<<<<<< HEAD
- (Linked hypotheses: [HYP-2](./test_card.md#hypothesis-2-students-willingness-to-use-a-course-recommendation-app), 
[HYP-4](./test_card.md#hypothesis-4-electives-can-shape-students-careers))
=======
- (Linked hypotheses: [HYP-2](./test_card.md#hyp-2-students-willingness-to-use-a-course-recommendation-app), 
[HYP-4](./test_card.md#hyp-4-electives-can-shape-students-careers))
>>>>>>> 7792041944bc3a76b736b7a60bbc227d1a7d27a8

---


## 3. Channels

- Delivered primarily via a Web App for frequent search and planning.  
- Student communities (WeChat, Discord, student societies/chats) amplify word-of-mouth and feedback.  
- Faculty touchpoints—websites, orientation, advising—help reach newcomers and align rules. Later, explore embedding into faculty pages/advising to reduce friction.  

---

## 4. Customer Relationships

- Self-serve onboarding with first-screen explanations of recommendation logic, data sources, and rule boundaries to reduce black-box concerns.  
- Keep info fresh and credible via anonymous contributions/corrections with lightweight moderation, versioning, and timestamps.  
- Support is low-touch: robust FAQs, surge response during peak enrolment, and alerts for critical changes (capacity/time shifts).  

---

## 5. Revenue Streams

- **Freemium**: aggregation, basic comparisons, subset of labels.  
- **Pro subscription**: intelligent scheduling, career mapping, deeper workload details, path export/simulation, change alerts.  
- **Partnerships/analytics**: B2B2C reports for faculties or societies (non-PII).  
- Pricing and willingness to pay validated via experiments.  

---

## 6. Key Resources

- Continuously updated structured course data (descriptions, timetables, pre-req chains, historical offerings).  
- Label corpus reflecting real learning experience (workload, assessment, teaching style, tools).  
- Explainable recommendation & rules engine for constraints and path trade-offs.  
- Infra: cloud storage, logging/monitoring, access control, compliance for peak load and community input.  

---

## 7. Key Activities

- Ongoing customer discovery & validation (interviews, prototype walk-throughs, HYP-1~HYP-7).  
- Extracting/cleaning external and user-contributed data.  
- Label governance/versioning.  
- Prototype design & usability testing for core scenarios.  
- Prioritize validating explanations for clarity and trustworthiness.  
- Enforce compliance: consent, anonymization, accountability, appeals.  

---

## 8. Key Partners

- Faculties/course teams for terminology, rule validation, pilots.  
- Student societies/peer-mentoring teams for reach, feedback, community.  
- Career services & industry partners for role profiles and skill frameworks.  
- Tech vendors (transcription, cloud) for cost and risk control.  

---

## 9. Cost Structure

- Cloud resources, transcription, system maintenance/monitoring.  
- Staffing: data cleaning, label moderation, risk control.  
- R&D: prototyping, usability testing, iteration.  
- Go-to-campus: events, materials, partnerships.  
- Track balance between governance/support spend and subscription/partnership revenue for sustainability.  
