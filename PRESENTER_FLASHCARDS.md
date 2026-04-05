# Engineering Failures & Lessons Learned - Presenter Flashcards

## How to Use These Flashcards
- **Print them out** and cut along dotted lines for physical cards
- **Use digitally** - fold your screen or use a flashcard app
- **Quick reference** before presenting each section
- **Study guide** to internalize key points

---

## SLIDE 1: THE HOOK - 147 Million People

### FRONT
**Opening Impact Statement**

---

### BACK
"147 million Americans. One missing software update. One ignored warning. Equifax, 2017."
- Lead with numbers that hit hard
- Pause for effect after "147 million"
- This sets the tone: real consequences
- Transition: "Who was vulnerable? Why?"

---

## SLIDE 2: WHAT ARE VULNERABILITIES?

### FRONT
**Why These 4 Vulnerabilities Matter**

---

### BACK
1. **OWASP Top 10** has been the same since 2003
2. Everyone knows about them
3. Everyone ignores them anyway
4. They all share one root: **trusting user input**

Key phrase: "These aren't new problems—they're recurring problems."

---

## SLIDE 3: SQL INJECTION - EQUIFAX 2017

### FRONT
**What Did Equifax Do Wrong?**

---

### BACK
**CVE-2017-5638** (Apache Struts)
- Patch was available for **several months**
- Attackers sent: `' OR '1'='1'` — always true
- Result: **9,000+ queries in 76 days, undetected**
- **147.9 million** SSNs, addresses stolen

**The Fix:** Parameterized queries = input is DATA, never CODE
```sql
// Bad: db.query("SELECT * FROM users WHERE id = " + id);
// Good: db.query("SELECT * FROM users WHERE id = ?", [id]);
```

---

## SLIDE 4: XSS - BRITISH AIRWAYS 2018

### FRONT
**How Did 22 Lines of Code Steal 429,000 Credit Cards?**

---

### BACK
**Cross-Site Scripting (XSS)**
- **22 lines** of injected JavaScript
- Ran on **every customer's payment page**
- **15 days** undetected
- **429,000 records** (names, addresses, full card numbers, CVVs)

**Root Causes:**
- No CSP (Content Security Policy) headers
- No file integrity monitoring
- Third-party JavaScript loaded without validation

**The Fix:** CSP headers + JavaScript monitoring + MFA

---

## SLIDE 5: IDOR - OPTUS 2022

### FRONT
**What's Simpler Than Hacking? Just Counting.**

---

### BACK
**Insecure Direct Object Reference (IDOR)**
- API left open to the internet
- **No authentication required**
- Customer IDs: 1, 2, 3, 4... **just sequential integers**
- Attacker's script: `for(let i=1; i<=9800000; i++) fetch('/api/customer/' + i)`

**Impact:** 9.8 million records = **1/3 of Australia's population**

**The Fix:**
- Authenticate **every endpoint**
- Use **random UUIDs**, not sequential IDs
- Rate limiting
- Anomaly detection (someone requesting 9.8M IDs is suspicious)

---

## SLIDE 6: OTHER VULNERABILITIES

### FRONT
**CSRF, CORS, & Directory Traversal - What Do They All Have in Common?**

---

### BACK
**CSRF** (GitHub 2008)
- Trick: Visit a malicious page while logged into GitHub
- It performs actions on your behalf without your knowledge
- Fix: Anti-CSRF tokens (verify requests originate from your app)

**CORS** (Misconfiguration Epidemic)
- Wrong: `Access-Control-Allow-Origin: *`
- Result: Any website can read your API responses
- Fix: Whitelist only trusted origins

**Directory Traversal** (Fortinet CVE-2018-13379)
- URL: `/api/files/../../../config/vpn_credentials`
- Attacker reads files they shouldn't access
- Fix: Validate and sanitize all file paths

**Common Thread:** Wrong assumptions about who can access what.

---

## SLIDE 7: THE PATTERN - 3 PRINCIPLES

### FRONT
**One Slide. Three Principles. Everything Else Is Details.**

---

### BACK
**01. Never trust user input**
- SQL Injection
- XSS
- Directory Traversal
→ Always validate, sanitize, parameterize

**02. Always verify identity**
- IDOR
- CSRF
- CORS
→ Always authenticate, always authorize

**03. Never stop maintaining**
- Equifax: Unpatched for months
- Optus: Forgotten API from 2018
- Fortinet: Known CVE ignored for years
→ Patches, audits, monitoring are not optional

**Closing line:** "Security is not a feature. It is a foundation."

---

## SLIDE 8: LESSONS LEARNED - THE CHECKLIST

### FRONT
**If You Do Nothing Else, Do These 5 Things**

---

### BACK
**1. Validate and sanitize all input**
- Whitelist expected characters/formats
- Never merge user input with SQL/HTML/JavaScript

**2. Apply principle of least privilege**
- Users get minimum permissions needed
- APIs return minimum data needed
- Defaults are restrictive, not permissive

**3. Patch immediately — don't wait**
- Don't wait for "stable" versions
- Vulnerabilities are announced; attackers hunt them
- Patch within 48 hours of critical CVEs

**4. Test security, not just functionality**
- Code review for SQL injection
- Penetration testing for XSS
- IDOR testing: try sequential IDs with auth tokens

**5. Make security a culture, not a checkbox**
- Developers own security, not just security team
- Security code review before every release
- Bake it into sprint planning

---

## SLIDE 9: CLOSING - THE CALL TO ACTION

### FRONT
**Every Record is a Person. Every Line of Code is a Decision.**

---

### BACK
**Come Full Circle:**
- 147 million people were affected by Equifax
- They trusted a company to protect their data
- The company had tools to prevent it
- They didn't use them

**Your Role:**
- You write the code
- You choose secure defaults
- You decide what gets patched
- You decide what gets monitored

**Finish Strong:**
"Build things that work. Build them for the people who trust you. Thank you."

**Then:** Open floor for Q&A

---

## QUICK REFERENCE CHEAT SHEET

| Vulnerability | Case | Year | Records | Root Cause |
|---|---|---|---|---|
| **SQL Injection** | Equifax | 2017 | 147.9M | Unpatched code |
| **XSS** | British Airways | 2018 | 429K | No CSP headers |
| **IDOR** | Optus | 2022 | 9.8M | Sequential IDs + no auth |

| Key Concept | Example | Fix |
|---|---|---|
| **User Input** | Raw SQL queries | Parameterized queries |
| **Identity** | No auth on API | Authenticate endpoints |
| **Maintenance** | 6-month-old patch | 48-hour patch SLA |

---

## SPEAKING TIPS

### Energy & Pacing
- **Slide 1:** Slow down, let impact sink in
- **Slides 2-6:** Build momentum with case studies
- **Slide 7:** PAUSE for the three principles
- **Slide 8:** Checklist = actionable, speak with conviction
- **Slide 9:** Emotional close, then silence before Q&A

### Audience Engagement
- **Ask:** "How many of you use sequential IDs in your APIs?" (Optus/IDOR)
- **Poll:** "Who knows what CSP stands for?" (XSS/BA)
- **Challenge:** "What would you do if it was your data?"

### Handling Questions
- "SQL Injection still happens?" → "Yes, every day. It's on OWASP Top 10."
- "Why didn't they patch?" → "Bad processes, bad culture, no accountability."
- "Isn't security expensive?" → "Less expensive than a $1.38B settlement."

---

## TIMING GUIDE

| Slide | Duration | Notes |
|---|---|---|
| 1 | 1:00 | Opening impact |
| 2 | 1:30 | Quick overview |
| 3 | 3:00 | First deep dive |
| 4 | 3:00 | Second case study |
| 5 | 3:00 | Third case study |
| 6 | 2:00 | Quick round-up |
| 7 | 2:30 | Principles (with pauses) |
| 8 | 2:00 | Checklist (actionable) |
| 9 | 2:00 | Emotional close |
| Q&A | 5:00+ | Open discussion |
| **TOTAL** | **25 mins + Q&A** | |

---

## NOTES TO SELF

- Start with energy, not apology
- Make eye contact during Slide 7 (three principles)
- Let the statistics breathe (don't rush big numbers)
- The checklist is the takeaway—repeat it
- End on emotion, not facts
- Be ready for "why would they do this?" questions
