# MSUkaIP — Chapters 4 and 5

---

# CHAPTER 4: RESULTS AND DISCUSSION

This chapter presents the results of the development and evaluation of MSUkaIP.
Testing followed the two stages set out in Section 3.4. Alpha testing was carried
out by the researchers: two rounds of tests on a real network, a load test of the
server, security testing, and an automated test suite. Beta testing was carried
out by respondents from the College of Information and Computing Sciences, who
used the system and rated it with the questionnaire in Section 3.4.3. The chapter
ends with a discussion of the results against the objectives in Section 1.3 and
the theories and systems reviewed in Chapter 2.

## 4.1 Alpha Testing

Alpha testing is testing of the complete system by the researchers themselves,
before it is placed in the hands of users. It had four parts. The system was first
tested on a real network in two rounds: the first, on the college's own student
network, showed that the network could not carry the system in its current
configuration; the second, on a dedicated offline network built for the purpose,
confirmed that the system works end to end once that obstacle is removed. The
server was then load-tested, attacked in security testing, and checked by an
automated test suite.

### 4.1.1 Round 1 — The CICS Student Network (LinkCode)

The first round was attempted on the college's student wireless network,
LinkCode, operated by the CICS LinkCode Student Council. The network is built
around a managed (smart) switch carrying several VLANs: two ports receive the
internet service provider uplinks, one port connects an OpenWrt-based
captive-portal gateway that authenticates users by voucher, and the remaining
ports connect the access points, each placed on its own VLAN. All client
traffic is therefore routed through the gateway.

![Figure 4.1 The LinkCode smart switch (TP-Link TL-SG108E); the cables labelled "ISP" carry the internet uplinks](photos/linkcode-switch.jpg)

**Table 4.1 — Alpha test results on LinkCode**

| Test | Result |
|---|---|
| Server laptop joins LinkCode and reaches the gateway | Pass |
| Server answers requests on the laptop itself (ports 3000/3443) | Pass |
| Phone on LinkCode opens the server's address | Fail — no response |
| Server laptop reaches other LinkCode clients (ping) | Fail — no response |

The failures were traced to **client isolation**, a policy on the access points
and the gateway firewall that blocks traffic between connected devices so that
each device can reach only the gateway and the internet. Firewall settings on
the server laptop were ruled out, since its listeners answered locally and no
rule refused the connections. Isolation is a reasonable default for a shared
public network, but it prevents any LAN-hosted application from operating:
messaging requires every client to reach the server, and voice calls
additionally require clients to reach one another directly, because the system
deliberately uses no relay (TURN) server.

On LinkCode, the system can operate in either of two configurations, both of
which require the network administrator:

1. **A dedicated VLAN** — one switch port and one access point or SSID without
   the captive portal and without client isolation, used for the system only.
   This supports messaging, file transfer and voice calls while leaving the
   rest of LinkCode isolated.
2. **A gateway firewall exception** — a reserved address for the server that
   bypasses the voucher, with all client VLANs permitted to reach it on TCP
   ports 3000 and 3443. This supports messaging, file transfer and the
   evaluation form, but not voice calls, since client-to-client traffic stays
   blocked.

Of the two, the dedicated VLAN is the recommended configuration, with the
server connected to the switch by cable and given a fixed address through a
DHCP reservation on the gateway. The fixed address does not remove isolation
on its own; it keeps the server's address, and therefore the users' bookmarks
and the server's HTTPS certificate, unchanged between sessions.

This finding indicates that deploying MSUkaIP on an institutional network is a
network-configuration decision as much as a software one. The second round was
designed to test the system under the conditions the dedicated VLAN would
provide.

### 4.1.2 Round 2 — A Dedicated Offline Network

The second round reproduced the recommended dedicated network with ordinary
equipment. The server laptop was connected by cable to a Tenda F6 router with a
fixed address of 192.168.0.50, and a TP-Link EAP110-Outdoor access point was
connected to the same router to provide the wireless network. The router
assigned addresses by DHCP and had no internet uplink, so the test ran fully
offline. Client isolation was not enabled. The access point was powered over
its network cable by a PoE injector placed between it and the router.

![Figure 4.2 Round 2 setup: the server laptop, the Tenda F6 router and the TP-Link EAP110-Outdoor access point](photos/round2-setup.jpg)

![Figure 4.3 Close-up of the Round 2 equipment: the router, the access point and the server laptop on the test bench](photos/round2-closeup.jpg)

![Figure 4.4 The PoE injector feeding power and data to the EAP110 access point](photos/round2-poe-ap.jpg)

The test was conducted on 3 December 2026. Three phones joined the access point
(192.168.0.103, .104 and .105) and opened the system at
`https://192.168.0.50:3443`. The researchers then worked through the core
functions of the system, from account creation to voice calls. Each result in
Table 4.2 is taken from the records the server itself wrote during the test —
the audit log, the message store, and the call log — rather than from the
testers' recollection.

**Table 4.2 — Alpha test results on the dedicated network (3 December 2026)**

| Area | Test | Evidence recorded by the server | Result |
|---|---|---|---|
| Access | Phones open the system with no internet uplink | Sign-ins from the three phone addresses | Pass |
| Accounts | Register three new accounts with institutional email | 3 registrations | Pass |
| Accounts | Administrator approves the pending accounts | 3 approvals | Pass |
| Accounts | First sign-in shows the terms agreement once | 3 terms acceptances | Pass |
| Accounts | Sign in and sign out | 8 sign-ins, 2 sign-outs | Pass |
| Messaging | Send text messages between phones | 3 messages from 2 senders | Pass |
| Files | Send an image | 1 image message | Pass |
| Files | Record and send voice messages | 2 voice messages from 2 senders | Pass |
| Calls | One-to-one voice calls between phones | 3 answered calls (Table 4.3) | Pass |
| Admin | Open user list, pending queue, audit log, login monitor and survey results | Each view logged | Pass |

![Figure 4.5 Round 2 in progress: phones connected to the dedicated network, with the administrator dashboard open on the server laptop](photos/round2-team-test.jpg)

Call quality was measured by the system itself from the WebRTC connection
statistics of each call.

**Table 4.3 — Voice calls on the dedicated network (3 December 2026)**

| Call | Status | Duration (s) | Avg. round-trip time (ms) | Avg. jitter (ms) | Packet loss (%) |
|---|---|---|---|---|---|
| 1 | Answered | 37 | 14.6 | 10.9 | 0.00 |
| 2 | Answered | 37 | 15.2 | 10.5 | 0.00 |
| 3 | Missed | — | — | — | — |
| 4 | Answered | 7 | 9.8 | 7.5 | 0.17 |

All three answered calls connected directly between the phones without any
relay server. Round-trip times stayed between 9.8 and 15.2 ms, average jitter
between 7.5 and 10.9 ms, and packet loss at or below 0.17%. These values are
well below the 150 ms one-way delay that ITU-T G.114 treats as acceptable for
conversation. The third call was not answered by the person called, so no
connection was made and no quality was measured.

Round 2 confirms that the system operates as designed once client isolation is
absent: accounts, messaging, file and voice-message transfer, and voice calls
all worked with no internet connection. It covered a subset of the full alpha
test plan; group calls, long-duration calls and the remaining administrative
functions were verified by the automated suite (Section 4.1.5) rather than on this
network.

### 4.1.3 Load Testing

Objective 3 requires the system to serve 50 to 100 concurrent users, and the
Real-Time Communication requirement in Section 2.1.5 sets a message delivery
time of under one second. Both were tested with a load-test script that
connects many simulated users to the server at once. Each user joined the
college-wide channel and sent five messages one second apart, while a separate
observer account measured how long each message took to arrive. The test ran
on 5 November 2026 against a copy of the database, never the live one.

**Table 4.4 — Load test results (5 November 2026)**

| Measure | Result |
|---|---|
| Simultaneous connections | 101 (100 users and 1 observer) |
| Messages sent | 500 |
| Messages delivered | 500 (100%) |
| Average delivery time | 51.8 ms |
| Longest delivery time | 162.1 ms |

Every message was delivered, and the slowest arrived in about one-sixth of a
second, well inside the one-second requirement. The server and the simulated
clients ran on the same machine, so the result measures the server's capacity
rather than the wireless network's; delivery over Wi-Fi adds the network delay
shown in Table 4.3.

### 4.1.4 Security Testing

Security testing was adversarial rather than confirmatory: each control was
attacked before and after implementation, and a test was accepted as valid only
once it had been demonstrated to fail against the unfixed system. Two defects
were identified and corrected during development.

**Finding 1 — Broken access control on group conversations.** Before correction, an authenticated user who was not a member of a group could
read that group's message history and post messages into it by supplying the
group's conversation key directly, bypassing the interface. The defect was
confirmed by signing in as a non-member account and successfully retrieving
messages from a group that account did not belong to.

The system now validates group membership on the server before any read or write
to a group conversation, and records refused attempts in the audit log as access
violations. The same rule governs entry to a group call. Re-testing with the same
attack confirmed both the read and the write are refused, while a legitimate
member is unaffected.

This corresponds to OWASP A01:2021 — Broken Access Control.

**Finding 2 — Stored cross-site scripting through display names.** Before correction, a display name containing HTML markup was rendered as markup
wherever that name appeared. Because display names appear in the administrative
dashboard, a script placed in a student's own name would execute in the
administrator's browser session. The defect was confirmed by registering an
account whose name contained an image tag with an error handler, and observing
that handler execute.

Every user-supplied value is now escaped at the point it enters the document.
Re-testing confirmed the same payload renders as inert text.

This corresponds to OWASP A03:2021 — Injection.

**Injection resistance.** Authentication inputs were tested with standard SQL injection payloads,
including `' OR '1'='1`, `' OR '1'='2`, and `' OR SLEEP(5)--`. All were rejected
and no timing delay was observed. The system uses parameterized queries
throughout, so such input is compared as a literal string rather than interpreted
as SQL.

**Table 4.5 — Security controls verified**

| Control | Implementation | Verified by |
|---|---|---|
| Password storage | bcrypt, cost factor 12 | Registration and login tests |
| Data at rest | AES-256-GCM, fail-closed | Message and file round-trip |
| Voice media | DTLS-SRTP, peer-to-peer | WebRTC requirement; LAN call test |
| Transport | TLS on port 3443 (self-signed) | Endpoint responds over HTTPS |
| Brute force | 5 failures / 15 min per address–account pair | Rate-limit test |
| Session revocation | JWT token versioning | Password-change test |
| Access control | Per-conversation membership check | Group IDOR test |
| Injection | Parameterized queries; output escaping | XSS and SQL payload tests |
| Path traversal | Filename pattern and resolved-path check | Backup download test |
| Privilege separation | Separate portals; admin-only routes | Authorization group |

### 4.1.5 Automated Testing

The system was verified through an automated test suite executed against two
browser engines, Chromium and Firefox, so that results do not depend on a
single rendering engine. Most tests operate the system through its own
interface rather than calling its endpoints alone, so that each result reflects
the system as a user would encounter it.

**Table 4.6 — Automated test coverage by area**

| Test suite | Area covered | Result |
|---|---|---|
| Interface | Authentication, portal separation, terms agreement | Pass |
| Interface | Messenger interface, navigation, conversation filters, settings | Pass |
| Interface | Real-time messaging | Pass |
| Interface | File and image upload | Pass |
| Interface | Administrative dashboard, pending queue, login monitor | Pass |
| Interface | Performance and responsive layout (320–1920 px) | Pass |
| API | Registration and authentication | Pass |
| API | Authorization and security guards | Pass |
| API | Account lifecycle | Pass |
| API | File upload | Pass |
| API | Security headers | Pass |
| Evaluation form | Rendering, validation and submission | Pass |
| Mobile layout | Small-screen layout regressions | Pass |
| Voice call | WebRTC call between two browser sessions | Pass |
| Landing page | Connection tutorial page | Pass |
| Feedback fixes | Changes made in response to respondent comments | Pass |
| Smoke | Reachability, notifications, survey persistence | Pass |

Of the 306 automated tests, **304 passed** across both browsers on 4 December
2026, and none failed. The remaining two were skipped by design because they
apply to one browser only: Firefox has no mobile-device emulation, and the
drag-and-drop test is reliable only in Chromium. Three tests passed on their
automatic retry rather than on the first attempt. Static analysis with ESLint reported no errors
across the server code and the inline scripts of all four front-end pages.

One known intermittent failure is documented: radio-button selection on the
evaluation form occasionally times out under Firefox when the full suite runs in
parallel. The affected tests pass consistently when that specification is run in
isolation, indicating a timing artefact of parallel execution rather than a
system defect.

**Responsive layout.** The interface was verified at viewport widths of 320, 375, 414, 768, 1024, 1280,
1654, and 1920 pixels. No horizontal overflow was observed at any width. On
screens narrower than 768 pixels the interface switches to a single-pane layout
with the navigation rail relocated to a bottom tab bar, and all interactive
targets meet the 44-pixel minimum recommended for touch input.

## 4.2 Beta Testing (Respondent Evaluation)

Beta testing is testing of the system by the people it is built for. Respondents used the system and completed the built-in anonymous evaluation
form between 5 and 7 November 2026. The form contains the 22 statements of the
questionnaire in Section 3.4.3, grouped into four sections, each rated on the
five-point Likert scale, followed by an optional comment.

### 4.2.1 Data Preparation

The survey store held 45 records at the close of collection. Sixteen of them
were created by the automated test suite during development, identifiable by
their test names, their test comment, and their timing within a single test
run; these were excluded. Of the remaining 29, eleven were exact repeats of
another record — the same respondent group, device, all 22 ratings and comment,
saved within about a minute of each other. They were caused by a defect that
saved the form more than once per visit, corrected on 7 November 2026, and each
repeated submission was counted once. The analysis below therefore covers
**18 respondents**.

### 4.2.2 Respondent Profile

**Table 4.7 — Respondents by group**

| Respondent group | Frequency | Percentage |
|---|---|---|
| Student (3rd Year IT/CS) | 1 | 5.6% |
| Student (4th Year IT/CS) | 16 | 88.9% |
| Faculty Member | 1 | 5.6% |
| **Total** | **18** | **100%** |

**Table 4.8 — Respondents by device used**

| Device | Frequency | Percentage |
|---|---|---|
| Desktop/Laptop (Windows) | 6 | 33.3% |
| Android Smartphone | 8 | 44.4% |
| iOS (iPhone/iPad) | 1 | 5.6% |
| Tablet | 3 | 16.7% |
| **Total** | **18** | **100%** |

*Percentages are rounded to one decimal place.*

The respondents are almost entirely fourth-year students. Only one faculty
member and one third-year student responded, so the results describe the
fourth-year student experience most reliably. Respondents used four kinds of
device, and two-thirds used a phone or tablet rather than a computer.

### 4.2.3 Reliability and Interpretation Scale

The internal consistency of the questionnaire was measured with Cronbach's
alpha over all 22 statements. The result, α = 0.88, is above the 0.70 threshold
and indicates good reliability.

Weighted means were computed with the formula in Section 3.4.3 and interpreted
using the following scale.

**Table 4.9 — Likert interpretation**

| Weighted Mean | Interpretation |
|---|---|
| 4.50 – 5.00 | Strongly Agree |
| 3.50 – 4.49 | Agree |
| 2.50 – 3.49 | Neutral |
| 1.50 – 2.49 | Disagree |
| 1.00 – 1.49 | Strongly Disagree |

### 4.2.4 Results by Section

**Table 4.10 — Weighted means by evaluation section**

| Section | Area | Weighted Mean | Interpretation |
|---|---|---|---|
| A | System Usability | 4.62 | Strongly Agree |
| B | Functionality | 4.31 | Agree |
| C | Performance | 4.23 | Agree |
| D | User Satisfaction | 4.39 | Agree |
| | **Overall** | **4.38** | **Agree** |

*The overall mean is computed over all 396 ratings (18 respondents × 22
statements).*

No statement received a "Strongly Disagree" rating, and only three of the 396
ratings were "Disagree". Every statement's weighted mean falls in the Agree or
Strongly Agree range.

**Table 4.11 — Section A: System Usability**

| # | Statement | WM | Interpretation |
|---|---|---|---|
| A1 | The MSUkaIP interface is easy to navigate and understand. | 4.78 | Strongly Agree |
| A2 | The functions and menus of the system are clearly labeled and intuitive. | 4.61 | Strongly Agree |
| A3 | I feel comfortable using MSUkaIP for academic communication within CICS. | 4.44 | Agree |
| A4 | The login and registration process is straightforward and user-friendly. | 4.61 | Strongly Agree |
| A5 | The system design (layout, colors, and icons) is visually appropriate for academic use. | 4.67 | Strongly Agree |
| | **Section mean** | **4.62** | **Strongly Agree** |

Usability was the highest-rated section and the only one in the Strongly Agree
range. Ease of navigation (A1, 4.78) was the highest-rated statement in the
whole questionnaire. The lowest item in the section, comfort in using the
system for academic communication (A3, 4.44), still falls under Agree; it
concerns the habit of using a new channel rather than the interface itself.

**Table 4.12 — Section B: Functionality**

| # | Statement | WM | Interpretation |
|---|---|---|---|
| B1 | Text messages are delivered accurately and completely to the intended recipients. | 4.56 | Strongly Agree |
| B2 | File transfer (PDF/DOCX) works reliably within the local network. | 4.39 | Agree |
| B3 | Image sharing functions correctly and images are displayed clearly. | 4.33 | Agree |
| B4 | The voice call (VoIP) feature connects successfully and the audio is clear. | 4.11 | Agree |
| B5 | The voice messaging feature (record-and-send audio clips) works as expected. | 3.94 | Agree |
| B6 | The group chat feature allows proper creation and communication within groups. | 4.33 | Agree |
| B7 | The admin broadcast announcement reaches all active users instantly. | 4.50 | Strongly Agree |
| | **Section mean** | **4.31** | **Agree** |

Text messaging (B1, 4.56) and broadcast announcements (B7, 4.50) were rated
highest. The two voice features were rated lowest: voice calls at 4.11 and
voice messages at 3.94, the lowest statement in the questionnaire. The comments
in Section 4.2.5 explain why. Two respondents reported that audio did not work
on their device; the cause was found to be a recording format that some phones,
notably iPhones, could not produce or play. It was corrected on 7 November 2026,
after most responses had been collected, so these ratings reflect the earlier
version.

**Table 4.13 — Section C: Performance**

| # | Statement | WM | Interpretation |
|---|---|---|---|
| C1 | The system loads quickly when accessed through the CICS Wi-Fi network. | 4.17 | Agree |
| C2 | Text messages are delivered with minimal delay (less than 1 second) within the LAN. | 4.22 | Agree |
| C3 | The system remains stable and does not crash during normal usage. | 4.28 | Agree |
| C4 | The system performs well even when multiple users are connected simultaneously. | 4.22 | Agree |
| C5 | The core chat features continue to function on the CICS LAN even when internet connectivity is limited. | 4.28 | Agree |
| | **Section mean** | **4.23** | **Agree** |

Performance was the lowest-rated section, although every statement is in the
Agree range. Loading speed (C1, 4.17) was rated lowest. Two respondents reported
earlier conversations "disappearing"; this was traced to the chat history
returning the oldest 100 messages of a conversation instead of the newest, so
recent messages seemed to vanish after a reload. It was corrected on
7 November 2026. Respondents are likely to read such a problem as instability,
which would explain why the section trails the measured results: in the load
test (Section 4.1.3) the slowest of 500 messages arrived in 162 ms.

**Table 4.14 — Section D: User Satisfaction**

| # | Statement | WM | Interpretation |
|---|---|---|---|
| D1 | MSUkaIP effectively addresses the communication problems caused by internet outages in CICS. | 4.33 | Agree |
| D2 | I would use MSUkaIP as a primary communication tool during internet disruptions. | 4.39 | Agree |
| D3 | MSUkaIP is a better alternative to internet-dependent platforms (Messenger, Telegram) within CICS. | 4.28 | Agree |
| D4 | The system meets my academic communication needs within the college. | 4.44 | Agree |
| D5 | I would recommend MSUkaIP to other students and faculty in CICS. | 4.50 | Strongly Agree |
| | **Section mean** | **4.39** | **Agree** |

Respondents would recommend the system to others (D5, 4.50) and would use it as
their main tool during internet disruptions (D2, 4.39). They agreed less
strongly that it is a better alternative to Messenger or Telegram (D3, 4.28).
This is consistent with the system's purpose: it is designed as a fallback for
when the internet fails and works only inside the college, not as a
replacement for platforms that reach users anywhere.

### 4.2.5 Qualitative Findings

Of the 18 respondents, 12 left a comment. The comments fall into four themes.

**Ease of use and design.** Seven comments were favourable, most often about
how easy the system is to use. The faculty respondent wrote that it "will be
the best alternative for messaging or communication within the campus premises
since it is exclusive for MSU constituents only." A student wrote: "Accessing
this web is easy and sending messages is fast."

**Defects.** Four respondents reported problems: earlier messages disappearing
from a conversation (two respondents), being unable to add members to a group
after creating it (two), voice messages not working (two), and images sent by
others not opening (one). One wrote: "Audio doesn't work, the sign out button at
the bottom right. I think better if top right."

**Interface suggestions.** Respondents asked for a "forgot password" option on
the sign-in page, the application's own dialogs instead of the browser's, a
more visible message box on tablets, a sign-out button that is harder to press
by accident, the Enter key to start a new line rather than send on phones,
clearer labels on the landing-page buttons, one notification per conversation
instead of one per message, and the Back button to return to the chat rather
than the landing page.

**Feature requests.** Respondents asked to reply to a specific message, to view
other users' profiles, and to search all registered users when starting a
private chat instead of choosing only from those currently online.

Following the iterative approach in Chapter 3, these comments were fed back into
development. On 7 November 2026 every reported defect was corrected, and the
following were added: replies to a specific message, emoji reactions, a
"forgot password" request to the administrator, adding members to an existing
group, the application's own dialogs, a wider message box on tablets, one
notification per conversation, Enter for a new line on phones, clearer landing
labels, a sign-out button that asks first and sits at the top of the screen on
phones, and a Back button that closes the open chat. Profile viewing and a
searchable directory for private chats were not added and are carried into the
recommendations in Chapter 5.

## 4.3 Discussion

### 4.3.1 Results Against the Objectives

**Objective 1 — Analyse the technical requirements of VoIP, TCP/IP and UDP and
the CICS network.** The analysis led to two design decisions that the tests
confirmed. Messages, files and signalling travel over TCP (HTTPS and
WebSocket), and voice travels over UDP directly between devices, with no STUN
or TURN server, because all devices share one local network. Round 2 of the
alpha test (Table 4.3) showed calls connecting this way with low delay and
loss. The analysis of the CICS network itself, in Round 1, found that LinkCode's
client isolation blocks both paths, which defines what the college must change
to deploy the system.

**Objective 2 — A secure web application for real-time messaging and voice
calls over the LAN using WebRTC.** Met. The automated suite (Section 4.1.5) and
both alpha rounds show messaging, file sharing, voice messages and voice calls
working, and Round 2 showed them working with no internet uplink at all.
Security testing (Section 4.1.4) found and corrected two defects and verified the
controls in Table 4.5.

**Objective 3 — Institutional email authentication, administrator approval,
AES-256-GCM encryption, for 50–100 concurrent users.** Met. Registration
accepts only institutional email domains, accounts wait for administrator
approval (shown in Round 2 by three registrations followed by three approvals),
messages and files are encrypted at rest, and the load test (Section 4.1.3)
delivered all 500 messages to 100 concurrent users, the slowest in 162 ms.

**Objective 4 — Evaluate performance and usability through a five-point Likert
survey with 30 respondents.** Partly met. The survey was conducted and the
results are reliable (α = 0.88), with an overall weighted mean of 4.38
(Agree). However, 18 valid respondents took part rather than the 30 planned,
and faculty are represented by a single respondent.

### 4.3.2 Results Against the Theories in Chapter 2

**Client-Server Architecture and Distributed Systems (2.1.1, 2.1.2).** MSUkaIP
combines both models. Messages, accounts and files pass through one central
server, which is what makes administrator approval, the audit log and
encryption at rest possible. Voice is peer-to-peer and never passes through
the server. Round 1 showed the cost of the client-server half: when clients
cannot reach the server, nothing works. Round 2 showed the benefit of the
distributed half: call quality depended only on the devices and the access
point between them.

**National ICT standards (2.1.3).** The system uses only open, standard
protocols (HTTPS, WebSocket, WebRTC), consistent with PeGIF. Round 2 ran with no
internet uplink, which is the infrastructure-resilience condition NICTEF
describes, and respondents agreed that the system addresses the problems caused
by internet outages (D1, 4.33). Institutional email authentication and the
security controls in Table 4.5 correspond to the identity standards and the
Data Privacy Act measures described in Sections 2.1.3.3 and 2.1.3.4.

**Quality of Service (2.1.4).** The theory names latency, jitter and packet loss
as the measures that matter for voice. All three were measured on every call
(Table 4.3) and were low: round-trip time under 16 ms, jitter under 11 ms, and
loss at or below 0.17%. MSUkaIP does not mark or prioritise voice packets
itself. The quality was achieved by sending voice directly between devices over
UDP on a lightly loaded network. On a busier network, prioritisation would have
to come from the access points, which is carried into the recommendations.

**Real-Time Communication (2.1.5).** The theory sets a message delivery time of
under one second. The load test averaged 51.8 ms and never exceeded 162.1 ms
with 100 concurrent users, and respondents agreed that messages arrive with
minimal delay (C2, 4.22).

**Shannon-Weaver Model (2.1.6).** In this model, latency, jitter and loss are
the noise in the channel. Keeping all traffic on the local network kept that
noise low in the measured calls, which is the effect the model predicts.

**Technology Acceptance Model (2.1.7).** TAM holds that perceived ease of use
and perceived usefulness drive adoption. Perceived ease of use corresponds to
Section A, the highest-rated section (4.62, Strongly Agree). Perceived usefulness
corresponds to Section D (4.39, Agree), and the intention to use it during
disruptions (D2, 4.39) and to recommend it (D5, 4.50) are both positive. On
these results, TAM predicts that students would accept the system. Faculty
acceptance cannot be judged from one respondent.

### 4.3.3 Results Against Related Systems

The matrix in Section 2.3 compares MSUkaIP with Zello, the LAN Chat Messenger,
Briar, BitChat and Cisco Jabber. The results support three of the differences
it claims.

First, unlike the LAN Chat Messenger, a Java desktop application, MSUkaIP needs
no installation. Respondents used it from Windows computers, Android and iOS
phones, and tablets (Table 4.8) through a browser alone.

Second, unlike Briar and BitChat, which are peer-to-peer and have no central
authority, MSUkaIP keeps a central server for accounts and administration. This
made institutional email authentication, administrator approval, the audit log
and broadcast announcements possible; broadcasts were among the highest-rated
functions (B7, 4.50). The cost is that the server, and a network path to it, must
be available.

Third, MSUkaIP provides voice calls and push-to-talk voice messages in the same
application as text and files, where Zello is primarily voice-only and Cisco
Jabber requires licensed infrastructure. The evaluation shows that this is
where MSUkaIP was weakest: the voice features received the lowest ratings
(B4, 4.11; B5, 3.94) before the 7 November corrections. Voice therefore remains
the area where the system most needs further evaluation.

---

---
# CHAPTER 5: SUMMARY, CONCLUSIONS AND RECOMMENDATIONS

## 5.1 Summary of Findings

This study designed, developed, and evaluated MSUkaIP, a LAN-based messaging and
voice communication system for the College of Information and Computing Sciences,
operating without internet connectivity.

The system was implemented as a Node.js and Express application using Socket.IO
for real-time messaging and presence, WebRTC for peer-to-peer voice, and SQLite as
an embedded database requiring no separate server process. The interface is
delivered as four self-contained web pages with no build step, so deployment on
the college server is a matter of copying files.

Functionally, the system provides real-time text messaging in private and group
conversations, with emoji reactions, replies to specific messages, and read
receipts. It also provides image and document sharing with encryption at rest,
push-to-talk voice messages, one-to-one and group voice calls over the local
network, and the addition of members to existing groups. For administration, it
offers account approval and management, password-reset requests handled by the
administrator, broadcast announcements, and a searchable security audit log. A
landing page guides users through connecting to the server, and an anonymous
evaluation survey collects respondent feedback.

The main findings are:

1. **Alpha testing.**
   - The college's student network, LinkCode, could not carry the system because
     of client isolation. On a dedicated offline network, every core function
     worked, and voice calls had round-trip times of 9.8–15.2 ms, jitter of
     7.5–10.9 ms and packet loss of at most 0.17%.
   - In the load test, with 100 concurrent users, all 500 test messages were
     delivered, in 51.8 ms on average and 162.1 ms at most.
   - Security testing identified and corrected two defects — a broken access
     control on group conversations and a stored cross-site scripting vector
     through display names — and verified resistance to SQL injection,
     brute-force authentication, and path traversal.
   - 304 of 306 automated tests passed across two browser engines, with none
     failing; the other two are single-browser tests skipped by design.
2. **Beta testing.** Eighteen respondents rated the system with an
   overall weighted mean of 4.38 (Agree). Usability was rated highest (4.62,
   Strongly Agree) and performance lowest (4.23, Agree). Voice messages were the
   lowest-rated function (3.94, Agree).

## 5.2 Conclusions

Presented against each specific objective.

**1. Technical requirements analysis.** The study confirmed that VoIP over a local
area network can be delivered without STUN or TURN infrastructure when all
participants share a subnet. WebRTC peers connect using host candidates alone,
keeping the entire media path inside the local network, and the measured call
quality was well within conversational limits. The analysis also established
that the college's existing student network must be reconfigured, through a
dedicated VLAN without client isolation, before the system can run on it.

**2. Secure web application for messaging and voice.** The objective was met. The
system delivers real-time messaging, one-to-one voice calls, and group voice
calls among members of a group, operating exclusively over the LAN. Voice media
is encrypted by DTLS-SRTP, which WebRTC mandates, and does not traverse the
server; the server relays signalling only.

**3. Integration with institutional authentication and encryption.** The objective
was met. Registration is restricted to institutional email domains, accounts
require administrator approval before first use, messages and uploaded files
are encrypted at rest with AES-256-GCM, and the server delivered every message
to 100 concurrent users in the load test.

**4. Evaluation through a five-point Likert survey.** The objective was partly
met. The survey was conducted with a reliable instrument (α = 0.88), and the
overall weighted mean of 4.38 indicates that respondents agree the system is
usable, functional, adequately fast and satisfying. The sample of 18 fell short
of the planned 30, and faculty were represented by one respondent.

**Overall conclusion.** MSUkaIP demonstrates that a college can operate a
self-contained communication system on its own network, retaining service during
internet outages and keeping message content within institutional control.
Respondents found it easy to use and would recommend it. Two further lessons
emerged. First, deploying such a system depends as much on the network's
configuration as on the software. Second, the security work carried out during
development — particularly the correction of an access-control defect that
would have exposed private group conversations — shows that such systems
require deliberate adversarial testing rather than functional testing alone.

## 5.3 Recommendations

**For the College.**

1. Deploy MSUkaIP on a dedicated machine within the CICS network rather than a
   staff workstation, so availability does not depend on one person's laptop.
   Place it on a dedicated VLAN without client isolation, coordinated with the
   LinkCode administrator, so that messaging and voice calls work across the
   college's access points (Section 4.1.1).
2. Enable voice prioritisation (Wi-Fi Multimedia) on the access points serving
   that VLAN, so call quality holds when the network is busy (Section 4.3.2).
3. Assign a member of staff to the administrator role for account approval and
   periodic review of the audit log.
4. Schedule regular database backups. The system provides a one-click backup from
   the administrative dashboard.

**For future evaluation.**

5. Repeat the evaluation with the corrected version, a sample of at least 30,
   and more faculty and third-year respondents, so the voice features in
   particular are rated after the 7 November corrections.
6. Repeat the alpha test on the LinkCode VLAN once it is set up, with more
   devices, group calls, and the full test plan.

**For future development.**

7. **Directory and profiles.** Let users search all registered users when
   starting a private chat, and view another user's profile, as respondents
   requested.
8. **Video calling.** The WebRTC foundation supports video; the current
   implementation carries audio only.
9. **Group calls at scale.** Group calls currently use a mesh topology, which
   limits practical group size. A Selective Forwarding Unit would allow larger
   groups at the cost of routing media through the server.
10. **Off-campus access.** Adding STUN and TURN servers, with the appropriate
    privacy assessment, would extend the system beyond the CICS wireless coverage.
11. **Mobile application.** A native client would permit background notifications,
    which a browser-based system cannot reliably deliver.
12. **End-to-end encryption.** Messages are presently encrypted at rest with a
    server-held key. End-to-end encryption would remove the server from the trust
    boundary, at the cost of the administrative oversight the institution
    currently requires — a trade-off warranting its own study.

## 5.4 Limitations of the Study

1. **Coverage.** The system operates only within CICS wireless coverage. Users
   outside the building cannot connect.
2. **Sample size and composition.** The evaluation involved 18 respondents from
   one college, below the 30 planned. Sixteen were fourth-year students, and
   faculty were represented by one respondent. Results describe this group and
   are not generalisable to other institutions or to faculty.
3. **Evaluation period and version.** Respondents used the system over a short
   period, so the study does not measure sustained adoption. Most responses were
   collected before the 7 November 2026 corrections, so the ratings describe the
   earlier version.
4. **Alpha test scale.** The dedicated-network alpha test used one access point
   and three phones and covered the core functions only. Group calls were not
   tested at the upper bound of group size, as mesh topology makes large group
   calls impractical by design.
5. **Load test conditions.** The load test ran the server and the simulated
   users on one machine, so it measures the server's capacity, not that of a
   wireless network carrying 100 real devices.
6. **Encryption model.** Encryption at rest protects against access to the
   database file or its backups. It is not end-to-end, and the study did not
   assess resistance to an attacker holding server-level access.
7. **Network configurations.** The system was tested on two networks: the
   college's student network, LinkCode, where it could not operate because of
   client isolation, and a dedicated router with one access point (Section 4.1).
   Operation on LinkCode depends on its administrator providing a dedicated VLAN
   or a firewall exception. Larger networks with several access points or VLANs
   were not assessed.
