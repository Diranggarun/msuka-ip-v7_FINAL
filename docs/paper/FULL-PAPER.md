# MSUkaIP: An Alternative Web-App Communication System in CICS Using Local Area Network

---

# CHAPTER 1: INTRODUCTION

         Internet connectivity has become an essential component of the learning experience in
higher education, facilitating access to educational resources, participation in online discussions,
and remote collaboration (Jones, 2020). However, the continuous advancement of internet
connectivity leads people to be dependent on the internet, especially in the College of Information
and Computing Science, where the internet plays a vital role in enhancing the learning of the
students.

         Excessive reliance on internet connectivity in academic environments can lead to
significant disruptions in the event of network failures, affecting productivity and communication.
(Smith & Brown, 2018). This excessive dependence on the internet, if some instances suddenly
happen, such as a poor connection on the internet due to many people that are connected, then
individuals who have an ongoing activity through online will have catastrophic consequences, such
as undelivered messages or failure to make a voice call during this period and for them to ensure
continuity, they frequently resort to buying mobile data load for texting or calling.This imposes a
significant financial burden, and for those who cannot afford it, it leads to delayed notifications and
further communication failures.

         This is particularly critical in the College of Information and Computing Sciences, where
most activities are internet-based. This issue underscores the weakness of the available
communication platforms that prioritize online functionality. This causes delays,
miscommunication, and loss of productivity when the internet is disrupted. This is further
aggravated because students and faculty must constantly buy costly mobile data loads for essential
text and voice communication. The need for alternative communication systems that can operate
on local networks without relying on the internet is becoming increasingly evident in educational
institutions seeking to ensure the continuity of academic activities.

         While there are many communication platforms available today, most of them rely heavily
on internet access to function. Very few systems are capable of operating offline or through local
networks, this creates a clear research gap. That's what led the researchers to MSUkaIP as a solution
for this problem. MSUkaIP is a local Wi-Fi-based communication system that enables users to send
messages and make calls without relying on internet connectivity

## 1.1 Project Context

         The capstone project entitled "MSUkaIP: An Alternative web-app communication

system in CICS using Local Area Network" is a web-app based designed to provide a dedicated
communication platform that operates entirely within the College of Information and Computing
Sciences' local network environment. The project aims to deliver reliable messaging and voice
communication through the existing LAN infrastructure, independent of any internet connection.
The project is scheduled to begin in September 2025 and conclude by the end of May.

         The problem addressed by this project is the college's heavy reliance on internet-dependent
communication platforms. When internet access becomes unstable or unavailable, students and
faculty face dropped calls, undelivered messages, interrupted communication, and reduced
productivity during transaction activities. These disruptions contribute to confusion, delays, and
academic stress.

         MSUkaIP is developed to offer a user-friendly web-application messenger tailored to the
needs of CICS students and faculty. The system will support text messaging, image transfer, and
audio communication through the local Wi-Fi network, without relying on the internet. Server
administrators will assist with monitoring system security and maintaining stable local network
performance. The system is intended to run on LinkCode, the college's existing student wireless
network operated by the CICS LinkCode Student Council, across the access points surrounding the
college.

         The researchers will study relevant technologies such as Voice over IP (VoIP), TCP, and
UDP for packet transmission, as well as the current network structure of CICS. Because the college
already maintains multiple Wi-Fi access points, the necessary infrastructure is largely available,
and users will be able to access the system anywhere within the CICS building.

## 1.2 Purpose and Description

         This capstone project aims to develop MSUkaIP, a local Wi-Fi-based communication

system designed to allow students and faculty to send messages and make voice calls through the
CICS local area network, even in the absence of internet connectivity.
         The primary purpose of the project is to support uninterrupted communication within the
college, reduce internet traffic during peak periods such as enrollment, and provide a dependable
alternative when internet connectivity fails. The project also seeks to address challenges caused by
unreliable internet access, which commonly disrupts essential tasks.

         Students will contribute by providing firsthand insights into their communication needs,
difficulties related to internet dependence, and the specific features they expect from a college
communication tool. Faculty members will assist in identifying communication requirements
essential for instructional activities, ensuring that the system supports communication continuity

## 1.3 Objectives

General Objectives:
To design and implement an alternative communication system that operates within the CICS local
area network without the need for internet connectivity.
To design, develop, and implement a LAN-based VoIP and Messaging System for the CICS that is
capable of supporting 50–100 concurrent users without external internet dependency.

Specific objectives
This study intends the following:

    1. To analyze the technical requirements of VoIP, TCP/IP, and UDP protocols and the CICS
         network infrastructure to ensure system compatibility.

    2. To develop a secure web application for real-time messaging and voice calls that operates
         exclusively over the LAN using WebRTC.

        3. To integrate the system into the CICS network with institutional email authentication, an
         administrator account-approval workflow, and AES-256-GCM encryption of stored messages
         and files, for secure access by 50–100 concurrent users.

    4. To evaluate system performance and usability through a 5-point Likert Scale survey with
         30 respondents to measure functionality and reliability.

## 1.4 Scope and Limitations

Scope

                  This project focuses on the design, development, and implementation of MSUkaIP, an
offline communication system accessible to all students, faculty, and administrators within the
College of Information and Computing Sciences. The system supports real-time text messaging in
private and group conversations, lightweight image sharing, file sharing for academic documents
(PDF and DOCX), push-to-talk voice messages, and localized voice calls over Wi-Fi networks
without internet connectivity. Administrators can additionally send broadcast messages to all
active users, review a security audit log, and monitor system usage through a dashboard. The
system also includes a built-in anonymous evaluation survey used to gather respondent feedback
for the study.

Limitation

         This project is limited to the physical coverage area of the CICS building. Users must
connect to the college's LinkCode Wi-Fi network to access the system, and the network must
provide MSUkaIP with its own VLAN in which connected devices can reach one another. All features, including text messaging,
lightweight image sharing, file sharing with Docs and PDFs and audio communication, are
restricted to this local network environment. User authentication requires valid institutional email
credentials. Furthermore, file sharing and image sharing is strictly limited to a maximum size of
5MB per transmission to ensure optimal network performance and prevent congestion within the
local server. Consequently, the system will not operate outside the CICS Wi-Fi coverage range.

         Voice calls are limited to one-to-one conversations and to group chats with a defined
membership. Group calls are not available in the Global Chat channel: WebRTC group calls use a
full mesh topology in which every participant holds a direct connection to every other, so a call
among n users requires n(n−1)/2 connections. Because Global Chat contains every approved
account in the college, a mesh call there would exceed the capacity of the CICS local network.
Furthermore, the encryption of messages and files at rest protects stored data against unauthorized
access to the database file or its backups; it is not end-to-end encryption, as the server holds the
encryption key in order to support the administrative and audit functions the institution requires.

## 1.5 Significance of the Project

         The MSUkaIP is significant because it provides a reliable and secure web-application
communication platform that does not require internet connectivity. By reducing dependence on
external networks, the system enhances productivity, lowers communication costs, and ensures
continuity during internet outages. The primary beneficiaries are

         The Client. The MSUkaIP gives them the immediate ability to communicate without being
restricted by poor internet or high personal costs. Since MSUkaIP runs on the college's local
network (LAN), every student and faculty member can send urgent messages and start voice calls
for their academic tasks and meetings, even when the external internet is completely down. This
single feature ensures that all classes and collaborative work remain uninterrupted and everyone is
financially unburdened by the need to purchase mobile data.

         Administrators. They gain a managed and centralized communication system that operates
entirely within the college's control. They can monitor the system's security and performance, using
access logs and session data to ensure consistent and secure communication within the college.
This dedicated LAN-based tool allows for immediate internal crisis communication and helps them
minimize disruptions caused by external network outages.

# CHAPTER 2: REVIEW OF RELATED LITERATURE AND SYSTEMS

         This chapter presents the relevant theories and systems that support the attainment of the
goals and objectives of the study

## 2.1 Review of Related Theories

### 2.1.1 Client-Server Architecture Model

         The Client-Server Architecture Model describes a network structure where multiple client
devices request services or resources from a centralized server. Tanenbaum and Van Steen (2017)
explain that this model allows efficient resource management, centralized control, and reliable
communication within local networks. MSUkaIP follows this architecture by hosting
communication services on a local server within the CICS LAN, while users access the system
through client devices connected via Wi-Fi. This model justifies the system's ability to function
independently of the campus WAN or internet gateway, ensuring reliable message delivery and
VoIP signaling within the local infrastructure

### 2.1.2 Distributed System Theory

         Distributed Systems Theory explains how multiple interconnected computers work
together to provide a unified service while sharing resources across a network. According to
Coulouris et al. (2012), distributed systems improve fault tolerance, scalability, and performance
by distributing processes across nodes. MSUkaIP reflects this theory by operating across multiple
devices connected to the CICS LAN, where communication services such as messaging and VoIP
are distributed among users without relying on a single external network. This supports the project's
goal of maintaining communication continuity even during internet failures

### 2.1.3 National ICT Standards and Framework

         The development and implementation of MSUkaIP are aligned with the following national

frameworks established by the Department of Information and Communications Technology
(DICT). These standards provide the legal and technical basis for establishing internal
communication systems within a government-funded educational institution

#### 2.1.3.1 Philippine e-Government Interoperability Framework (PeGIF)

         The Philippine e-Government Interoperability Framework (PeGIF) provides the technical
standards and policies for seamless data exchange and system integration within government-
funded institutions. According to the Department of Information and Communications Technology
(DICT, 2017), technical interoperability ensures that systems use open and standardized protocols
to remain flexible and scalable. MSUkaIP aligns with this framework by utilizing standardized
communication protocols such as TCP/IP for messaging and UDP for VoIP services. By adhering
to these national standards, the project ensures that the messenger can integrate with existing CICS
network hardware and maintain compatibility with future university-wide ICT infrastructure
without the need for proprietary modifications.

#### 2.1.3.2 National ICT Ecosystem Framework (NICTEF): Infrastructure Resilience

         The National ICT Ecosystem Framework (NICTEF) serves as the strategic roadmap for
the country's digital environment, with a primary pillar focused on "Responsive and Resilient
Infrastructure." The DICT (2019) emphasizes that critical communication systems must be built
with redundancy to ensure business continuity during external service disruptions. MSUkaIP
reflects the core objectives of NICTEF by providing a Local Area Network (LAN)-based failover
mechanism. By enabling internal academic communication to function independently of an
external Internet Service Provider (ISP), the system implements the national standard for
infrastructure resilience, ensuring that essential coordination within the college remains
uninterrupted during regional internet outages.

#### 2.1.3.3 National Government Identity and Security Standards

         The National Cybersecurity Plan and the GovMail Service Guidelines (Memorandum
Circular 2015-002) mandate that internal government and academic communications must use
trusted identities to ensure accountability and data integrity. These standards require the use of
official institutional accounts to prevent unauthorized access and data breaches. MSUkaIP
incorporates these security standards by utilizing Institutional Email Authentication as the primary
gatekeeper for user access. This ensures that the system operates within a "trusted environment"
where only verified members of the MSU-CICS community can communicate, thereby fulfilling
the national requirement for secure identity management and protecting sensitive academic
information from external threats.

### 2.1.4 Quality of Servicee (QoT) Theory

         The Quality of Service Theory refers to a set of technologies and techniques used to

manage network resources by prioritizing specific types of data traffic to ensure reliable
performance. According to Wang (2001), QoS is essential for networks that handle diverse traffic
types, as it provides the mechanisms necessary to minimize "jitter," packet loss, and latency for
time-sensitive applications. This theory is fundamentally critical to the MSUkaIP system,
particularly for its Voice over IP (VoIP) module. Because voice data is transmitted via User
Datagram Protocol (UDP), it is highly sensitive to network congestion. MSUkaIP applies QoS
principles by sending voice directly between devices over UDP, separate from the text and file
traffic that passes through the server, and by measuring the latency, jitter, and packet loss of every
call. Prioritizing voice packets on a busy network is a function of the access points, which can be
configured to do so when the system is deployed. This supports the project's objective of providing
a high-quality, real-time institutional communication tool.

### 2.1.5 Real-Time Communication (RTC) Theory

         The Real-Time Communication theory refers to the framework of protocols and

architectural standards designed to facilitate the near-instantaneous exchange of information across
a network without perceptible latency. According to Johnston (2014), RTC is characterized by the
elimination of transmission delays to ensure that digital interaction whether through text, or
voicemimics the flow of live, face-to-face communication. This theory is highly applicable to the
development of MSUkaIP, as it provides the technical justification for the integration of
WebSockets and Socket.IO to manage persistent, two-way messaging, as well as the use of
WebRTC for the system's VoIP module. By applying RTC principles, the study ensures that the
localized communication system achieves its objective of maintaining a message latency of less
than one second, providing students and faculty with a high-performance alternative to internet-
dependent platforms.

### 2.1.6 Shanon-Waver Communication Method

         Shannon-Weaver Model of Communication describes communication as a process

involving a sender, transmitter, channel, receiver, and destination, while accounting for noise that
may distort the message (Shannon & Weaver, 1949). In digital network environments, noise can be
interpreted as latency, jitter, packet loss, and bandwidth congestion that affect data transmission
quality. MSUkaIP applies this model by reducing communication noise through LAN-based
transmission, which minimizes latency and packet loss compared to congested Wide Area Network
(WAN) connections. This theory supports the system's design goal of improving the reliability and
quality of message and voice communication within the CICS local network.

### 2.1.7 Technology Acceptance Model (TAM)

         Technology Acceptance Model (TAM) proposes that users' acceptance of a system is

primarily influenced by perceived usefulness and perceived ease of use (Davis, 1989). In an
academic environment, students and faculty are more likely to adopt a communication system if it
improves productivity and is simple to operate. MSUkaIP applies TAM by focusing on a user-
friendly interface and practical features such as local messaging and voice calls, which directly
address communication disruptions caused by unreliable internet access. This theory supports the
expectation that MSUkaIP will be accepted and adopted within CICS.

#### 2.1.3.4 Republic Act No. 10173 (Data Privacy Act of 2012)

         Republic Act No. 10173, the Data Privacy Act of 2012, mandates that entities processing
personal information implement reasonable organizational, physical, and technical security
measures to protect personal data against unauthorized access, disclosure, and destruction
(National Privacy Commission, 2012). Section 20 of the Act specifically requires safeguards such
as access control, encryption, and the ability to identify and monitor security incidents. MSUkaIP
operationalizes these requirements through several technical measures: user passwords are hashed
with the bcrypt algorithm; chat messages and uploaded files are encrypted at rest using
AES-256-GCM; uploaded files are stored outside the public web directory and served only to
authenticated users; repeated failed logins are rate-limited; user sessions can be revoked
immediately through token versioning; and an audit log records the actor, IP address, and device of
every security-relevant action. The audit log can be filtered by action type, user, and date range, so
that a specific class of event — for example, all failed login attempts against one account in a given
week — can be isolated from routine activity, satisfying the Act's monitoring requirement. These
measures ensure that a communication system operated by a government-funded academic
institution meets its statutory obligation to protect the personal data of its students and faculty.

## 2.2 Review of Related Systems

         This section reviews existing communication systems related to the proposed study and
examines their limitations in addressing the communication needs of the College of Information
and Computing Sciences (CICS), particularly during internet disruptions.

### 2.2.1 BitChat (University of the Philippines)

         BiTChat, developed by the University of the Philippines, is a campus-based messaging
system designed to support communication through ad-hoc device-to-device networking. Devices
within approximately a 300-meter range can form temporary networks, allowing messages to hop
across multiple nodes and reach recipients beyond the sender's immediate vicinity. This approach
enables communication without reliance on external internet connectivity and is effective for
campus-level coordination.

         However, BiTChat is primarily optimized for messaging functions, with limited support
for voice communication and centralized management. Its implementation is also tailored to UP's
specific infrastructure and mobility-oriented use cases. Consequently, while BiTChat demonstrates
the feasibility of decentralized campus communication, it is less directly applicable to CICS, which
requires a structured LAN-based system with centralized control and integration into departmental
workflows.

### 2.2.2 Briar Messenger

         Briar is an open-source, decentralized messaging application designed for high-security

environments where internet connectivity is frequently blocked, monitored, or unavailable. Unlike
traditional messaging platforms that rely on central cloud servers, Briar utilizes a peer-to-peer (P2P)
architecture that synchronizes data via Bluetooth and Wi-Fi Direct to ensure continuous
information flow during internet blackouts or in remote locations. This system serves as a primary
technical reference for MSUkaIP due to its robust offline functionality and its implementation of
real-time protocols over a local mesh network. While Briar focuses on decentralized
synchronization, MSUkaIP adopts a similar goal of "Internet Independence" but optimizes it for a
campus environment using a LAN-based Client-Server model. Furthermore, Briar's development
of secure, low-latency VoIP features that operate without a central authority provides a critical
feasibility benchmark for the MSUkaIP VoIP module demonstrating that high-quality voice
communication is achievable over localized, non-internet infrastructures.

### 2.2.2 Cisco Jabber

         Cisco Jabber is an enterprise-grade unified communications client that supports instant

messaging, voice over IP (VoIP), video calls, and file sharing. It utilizes a hybrid communication
model, employing TCP for signaling and data transfer and UDP for real-time voice and video
transmission. Jabber operates efficiently within enterprise LAN environments when connected to
Cisco's unified communications servers.

         Despite its reliability and feature completeness, Cisco Jabber requires licensed Cisco
infrastructure and is primarily designed for corporate environments. The cost and complexity of
deployment make it impractical for localized academic use within CICS. MSUkaIP follows a
similar hybrid protocol concept for real-time communication but is designed as a lightweight, web-
based system hosted on a local server, providing a cost-effective and institution-specific alternative
without licensing dependencies.

### 2.2.3 LAN Chat Messegner (LCM) Using Java Programming with VoIP

         This study introduces a LAN-based messaging application designed to enable cost-free

internal communication for organizations. The system integrates text messaging, and Voice over
IP (VoIP) calls within a local network, eliminating the need for internet-based services.
Built on Java with TCP/IP client-server architecture, the system allows multiple users to
communicate simultaneously over the LAN. Messages and files are transmitted in real-time, while
VoIP calls provide audio communication without external connectivity.
The findings validate that multiple communication features can be successfully merged into a
standalone LAN application. The system is highly effective within the networked environment but
cannot extend its services beyond the local network.

### 2.2.4 Zello (Local Area Network Mode)

Zello is a globally recognized "Push-to-Talk" (PTT) application that provides instantaneous,
walkie-talkie-style voice communication. While typically cloud-based, Zello offers a specific
enterprise version that can be configured to operate on a private local server, allowing devices on
the same Wi-Fi network to communicate without an external internet connection. According to
Zello Inc. (2023), the platform is engineered for high-quality, low-latency audio using specialized
Voice over IP (VoIP) protocols optimized for real-time institutional coordination. This system
serves as a professional-grade benchmark for MSUkaIP, justifying the inclusion of a dedicated VoIP
module to ensure clear and immediate voice interaction within the CICS building. While Zello is
primarily voice-focused, MSUkaIP improves upon this model by integrating institutional email
authentication and multi-modal features--such as text messaging and file sharing--into a single,
unified web application tailored for academic workflows.
14

## 2.3 Table Matrix of Related Systems

Features                    Proposed           Zello         LAN Chat    Briar      BitChat           Cisco
                            System             (Private      Messenger   Messenger  (UP)              Jabber
                            (MSUkaIP)          Server)       (LCM)

Functions Without Internet                                                                            

LAN / Wi-Fi Based                                                                                     

Two-Way Comm.                                                            (P2P/Mesh)
(Chat/Voice)                                                                                (Ad-hoc)
Multimedia (Files/Images)
Web-Based Interface                                                                                   

Institutional Email Auth                       (Primary                  (Primary (Primary

                                               Voice)                    Chat)      Chat)

                                                                                                      

                                                                                                      

                                               (App-         (Java App)  (App-      (App-             (Software)
                                               based)                    based)     based)

## 2.4 Technical Background

         The proposed study will be conducted at the College of Information and Computing

Sciences (CICS) of Mindanao State University - Main Campus. As a leading institution for
technology education, the college is equipped with a Local Area Network (LAN) and various Wi-
Fi access points distributed across its buildings. Student wireless access is provided by LinkCode,
a network operated by the CICS LinkCode Student Council, which is the network MSUkaIP is
intended to run on. Despite this infrastructure, the current mode of
communication for academic materials relies heavily on internet-dependent platforms such as
Facebook Messenger, Google Classroom and Telegram.

         This chapter presents the organizational structure of the CICS to identify the key
stakeholders of the system. Furthermore, it illustrates the existing workflow of information
dissemination to highlight the communication gaps caused by internet fluctuations, which the
proposed MSUkaIP system aims to address.

### 2.4.1 Organizational Chart

         The figure above illustrates the hierarchical structure of the College of Information and
Computing Sciences (CICS) at Mindanao State University - Main Campus. This structure serves
as the foundation for the User Access Levels within the proposed MSUkaIP system.

### 2.4.2 Workflow

### 2.4.2 Existing Workflow

![Existing Workflow](../../Claude outputs/figures/as-is-flowchart.png)

         The diagram depicts the existing manual workflow utilized by the faculty and students of
CICS for communication. Currently, the process is heavily reliant on external, internet-based
platforms such as Facebook Messenger, Google Classroom, and Telegram.

         As shown in the flowchart, the dissemination process begins when a sender (Dean or
Faculty) initiates a message or lightweight photo sharing. The workflow encounters a critical
decision point: "Is Internet Connectivity Available?" If the signal is stable and the user has
mobile data, the message is transmitted successfully. However, if the internet connection is unstable
or the student lacks data credits, a common scenario on campus, the process terminates or
experiences significant latency. This dependency creates a "single point of failure," resulting in
delayed announcements and disrupted academic coordination.

### 2.4.3 Proposed Workflow

![Proposed Workflow](../fig-2.4.3-workflow.png)

         The figure above illustrates the streamlined workflow of the proposed MSUkaIP system.
Unlike the existing method, this workflow eliminates the dependency on external Internet Service
Providers (ISPs) by utilizing the college's existing Local Area Network (LAN) infrastructure.

         In this process, the user (Faculty or Student) simply connects to the campus Wi-Fi access
point. Instead of routing data through the internet, the system directs the user to the local MSUkaIP
server via a web application. Once authenticated using their institutional credentials, users can send
messages and lightweight images that are routed directly through the local server. This ensures that
communication remains real-time and cost-free, guaranteeing the delivery of academic materials
even during internet outages or network congestion.

# CHAPTER 3: METHODOLOGY

        Figure 3.1 illustrates the Agile Method that will be used in the development of the project

                  Figure 3.1 illustrates the Agile Method that will be used in the development of the project

         This capstone project utilizes the Scrum Agile Methodology because its iterative approach
is best suited for developing a complex, real-time system like MSUkaIP. Firstly, Scrum's fixed-
length Sprints allow for Incremental Delivery and Risk Mitigation, enabling the team to develop
and test core features like Text Messaging and the complex VoIP Module in isolation, ensuring
stability before final integration. Secondly, Scrum mandates Continuous User Feedback through
frequent Sprint Reviews with respondents, which guarantees the final product meets the required
Usability and directly addresses the communication issues identified in the Empathy Map. Finally,
by managing the Product Backlog, Scrum facilitates Flexible Scope Control, allowing the team to
prioritize Mandatory functions and adapt quickly to any technical challenges or changes in
requirements, thereby providing comprehensive Risk Management throughout the project timeline.

## 3.1 Requirements Gathering

### 3.1.1 Empathy Map

![Figure 3.2 Empathy Map](../fig-3.2-empathy-map.png)

         The empathy map for CICS students and faculty describes how they struggle with the
unreliability of internet-dependent platforms for daily academic communication. They frequently
encounter dropped calls, failed file transfers, and delayed announcements when the network is
unstable, which makes their workflow inefficient and causes significant academic stress and
confusion. They want a dependable, localized communication system that operates entirely on the
campus Wi-Fi to ensure real-time messaging and lightweight image sharing without relying on an
internet connection.

### 3.1.2 Functional Requirements and Non-functional Requirement

Requirement  Table 3.1 Functional and Non-functional Requirements  Priority
                                             Type                  Mandatory

User Authentication: The system shall          Functional
allow students and faculty to log in using
their verified institutional Email and
password.

Users shall be able to send and receive text   Functional          Mandatory
messages in real-time to other connected
users without internet access.

The Admin shall be able to send a              Functional          Mandatory
"Broadcast Message" that notification to all
active users.

The Admin shall be able to approve pending     Functional          Mandatory
registrations, and add, edit, deactivate, or
remove user accounts.

The system shall store chat logs locally so    Functional          Mandatory
users can view past conversations upon
relogging.

Users shall be able to send lightweight files  Functional          Mandatory
(Docs and PDFs) and images within the
local network.
Users shall be able to initiate peer-to-peer     Functional                 Mandatory
voice calls within the local network
(WebRTC).

Requirement                                                  Type           Priority
                                                                               Mandatory
Text messages should be delivered with a         Performance
latency of less than 1 second or more                                       Mandatory
within the CICS LAN environment.

The system must remain fully functional for      Availability
local communication even when the external
ISP (Internet) connection is down.

The local server should support at least 50-     Reliability / Scalability  Mandatory
100 concurrent user connections without
crashing.

User passwords must be hashed using bcrypt       Security                   Mandatory
(cost factor 12); chat messages and uploaded
files must be encrypted at rest using
AES-256-GCM; uploads must be stored in a
restricted directory served only to
authenticated users; repeated failed logins
must be rate-limited to five attempts per
fifteen minutes per account and address; the
administrative and student portals must be
separated so that neither role can
authenticate on the other's page; and a
secure HTTPS origin must be available on the
local network.

The user interface (UI) must be responsive       Usability                  Mandatory
and accessible on both mobile browsers
(Android) and desktop browsers.
The web application should run on any        Compatibility / Portability  Mandatory
standard browser (Chrome, Edge, Firefox)
without requiring client-side installation.

### 3.1.3 Gantt Chart (based on 3.1.2)

![Gantt Chart](../fig-3.1.3-gantt.png)

## 3.2 Design

### 3.2.1 Hierarchical Input-Process-Output

![Hierarchical Input-Process-Output](../fig-3.2-hipo.png)

 Figure 3.2 illustrates the Hierarchical Input-Process-Output that graphically represents the proposed system's control
                                                          structure and hierarchy.
         The Hierarchical Input-Process-Output (HIPO) diagram provides a top-down overview of
the MSUkaIP system structure. It decomposes the main application into its core functional
Messaging, VoIP, User, and Admin . Each Function is broken down into its respective sub-
processes, showing how the system handles data from initial user input, through internal
processing, and finally to system output.

         The primary communication functions. Messaging covers text communication, message
handling, and real-time delivery, while VoIP manages voice session setup, signaling, and audio data
transmission. This streamlined view ensures that the essential communication features are clearly
organized and aligned with the system's architectural goals.

### 3.2.2 Input-Process-Output

![Figure 3.3 IPO Diagram for Data Transformation](../fig-3.3-ipo.png)

1. User & Authentication Module

         The User and Authentication Module is the system's entry point, ensuring only authorized
users can access the platform. It begins when the user enters their institutional email and password.
These credentials are checked against the database to confirm their validity. If the information
matches, the system generates a session token (JWT) that identifies the user and grants access to
the system. If not, an error message is returned. This module ensures secure login and provides the
token needed to access all other system features.

2. Messaging Module

         The Messaging Module handles real-time chat communication within the system. It begins
with the user's input, which includes the message content and the intended recipient. The system
processes this by validating the message, saving copy to the database for record-keeping, and
routing it to the target user through WebSocket for fast, real-time delivery. The output is a
successfully delivered message along with a notification sent to the recipient, ensuring reliable and
instant communication between users.

3. VoIP (Voice over IP) Module

         The VoIP Module manages real-time voice calls within the system. It begins with the user's
call request and the audio packets captured by the microphone. The system processes this through
signaling, which establishes and negotiates the call connection. Once the session is set up, audio is
streamed over RTP on UDP to ensure fast, uninterrupted communication. The output is an active
voice call between users along with recorded call details, such as the start time, end time, and
participants.

4. Administration Module

         The Administration Module oversees user management and system-wide operations. It
begins with inputs from administrators, such as adding or removing users, creating groups, sending
broadcasts, or managing sessions. The system processes these actions by verifying admin
permissions and executing the appropriate commands. The output includes updated user records,
newly created groups, broadcast messages delivered, and real-time monitoring of user activity,
ensuring smooth and controlled system management.

### 3.2.3 Use Case Diagram

![Figure 3.4 Use Case Diagram](../fig-3.4-use-case.png)

         The Use Case Diagram visualizes the functional interactions between the system and its
primary actors: Students, Faculty, and the Admin/Dean. It defines the scope of the system by
illustrating the specific actions each user role is permitted to perform, such as sending messages,
initiating voice calls, creating channels, or managing user accounts. This diagram establishes the
system's boundaries and ensures that the developed features align with the distinct privileges and
responsibilities of each stakeholder within the CICS.

### 3.2.4 Entity-Relationship Diagram

![Figure 3.5 Entity-Relationship Diagram](../erd.png)

                  The Entity-Relationship Diagram defines the logical database structure of MSUkaIP. The
schema comprises seven entities. Users stores account identity, the bcrypt password hash, role,
account status, and a token version used for session revocation. Messages stores every message
with its conversation key, type, encrypted body, and file metadata, and is linked to its sender.
Groups stores group chats and their creator, while Group Members resolves the many-to-many
relationship between users and groups and enforces uniqueness so that a user appears in a group
exactly once. Calls records voice call attempts with caller, receiver, status, and duration. Audit
Logs records security-relevant actions with the acting user, IP address, and device.

         Survey Responses stores evaluation results and is deliberately not linked to the users table:
the absence of that relationship is what makes the evaluation anonymous, since a stored response
cannot be traced back to an account.

         All relationships are enforced with foreign keys, and the database runs with foreign-key
constraints enabled, so referential integrity is maintained by the database engine rather than by
application code alone.

### 3.2.5 Architectural Design

![Figure 3.6 Architecture Diagram](../fig-3.6-architecture.png)

         A. WebSocket
         The web version of Messenger communicates via standard HTTPS and uses WebSockets
for instant notifications and constant communication between the server and the web client.
         B. Socket.IO
         Socket.IO is a JavaScript-based real-time communication library that enables instant, bi-
directional, event-driven data exchange between clients and a server. Unlike traditional HTTP
requests that follow a request-response pattern, Socket.IO keeps a persistent connection open,
allowing both the client and server to send data at any moment without waiting for each other.
         This is essential for systems that require low-latency communication, such as messaging
platforms, collaborative applications, and VoIP signaling.

         C. VoIP Signaling (WebRTC)
         This component sets up and manages voice calls. It helps two devices connect directly for
voice communication by handling call setup and connection details. Once connected, WebRTC
sends voice data smoothly using UDP, making calls low-latency and suitable for the campus
network.
         WebRTC is a technology, which involves STUN and TURN servers (Session Traversal
Utilities for NAT and Traversal Using Relays around NAT) to establish peer-to-peer connections.
         D. PostgreSQL / MySQL Database
         This database stores all important system information such as user accounts, group chat,
chat messages, and system logs. It keeps data organized and ensures that everything is saved
securely and can be retrieved anytime.
         E. Redis Cache
         Redis temporarily stores fast-changing data such as who is online, active sessions, and
quick lookups. This helps the system respond instantly and reduces delay, especially during
messaging and presence updates.
         F. Transport Layer
         TCP ensures reliable, ordered, and secure delivery of data like messages and file transfers.
UDP is used for real-time services like voice calls, where speed is more important than perfect
reliability.
    � UDP: Provides fast, low-latency delivery for real-time communication like voice calls.
    � TCP: Ensures reliable and ordered delivery of messages and other critical data.
         TCP 3-Way Handshake
         The TCP 3-way handshake is the process used to establish a reliable connection between a
client and the server before exchanging data. It ensures that both sides are ready, synchronized, and
able to communicate without errors.
Steps of the 3-Way Handshake

1. SYN (Synchronize) - The client sends a SYN packet to the server to request a connection.

2. SYN-ACK (Synchronize-Acknowledge) - The server responds with a SYN-ACK packet,
    confirming the request and showing it is ready.

3. ACK                        (Acknowledge)  -

The client sends back an ACK packet, completing the handshake and establishing a stable

TCP session.

### 3.2.6 Network Architecture Design

![Figure 3.7 Network Architecture Design](../fig-3.2.6-network.png)

         Network Architecture Design shows how the MSUkaIP system is deployed inside the
college using the existing LinkCode network topology of the college. It illustrates how the local
server is connected to the college switches, access points, and wired backbone, and how data flows
through these paths to deliver messaging, VoIP.

         LinkCode is built around a managed (smart) switch. Two ports receive the internet uplinks,
one connects an OpenWrt gateway that handles voucher login, DHCP, and the firewall, and the rest
connect access points, each on its own VLAN. These VLANs use client isolation, which lets a device
reach only the gateway and the internet. MSUkaIP needs devices to reach the server and, for voice
calls, one another, so it is given its own VLAN (VLAN 50) with no voucher login and no client
isolation. The MSUkaIP server is connected to the switch by Ethernet cable with a fixed address,
and one access point on VLAN 50 broadcasts the system's Wi-Fi network. Messages and files travel
from the device through the access point and switch to the server; voice travels directly between
devices through the access point. All traffic stays within LinkCode without using the external
internet, and the rest of LinkCode is left unchanged.

## 3.3 Development

         The development of the MSUkaIP messaging system involves designing the appropriate
software architecture, selecting suitable development tools, and identifying the required hardware
resources to ensure smooth implementation within the College of Information and Computing
Sciences (CICS) Local Area Network (LAN). This section outlines both the software and hardware
specifications needed to support the system's core functions, including messaging, file sharing,
channel management, session tracking, and administrative monitoring.

   3.3.1. Software Specification

         This section outlines all software tools, technologies, and platforms required to develop
and deploy the MSUkaIP LAN-Based Messenger System.

   A. Programming Language  Purpose
Language
Python                      Backend logic for authentication, message
                            handling, file transfer, and channel
                            management.
HTML,CSS, and JavaScript              Front-end interface for real-time user
Node.js, Python (FastAPI)             interaction

                                      Manages API requests and server-side
                                      operations.

B. Development Framework

Framework / Library                   Function

Node.js (Express.js) / Python (FastAPI, Manages API requests and server-side

Django)                               operations.

Socket.IO / WebSocket                 Provides real-time communication between
                                      clients over LAN.

Vue.js / React                        Enables a responsive, user-friendly interface.

C. Database Management System

DBMS                                  Purpose

MySQL / MariaDB                       Stores persistent system data aligned with the
                                      ERD (users, messages, channels, logs).

D. Server and Communication Protocol

Protocol                              Purpose

TCP                                   Reliable message delivery,       login
                                      authentication, file transfers.

UDP                                   Optional for VoIP or fast lightweight
                                      broadcasting.

HTTP/HTTPS                            API communication between server and client.
WebRTC                               To establish and manage real-time voice calls
                                     by connecting two devices directly and
WebSocket                            transmitting audio through UDP, ensuring fast,
   E. Operating System               low-latency communication within the campus
                                     network.
OS                                   Real-time messaging and presence updates.
Windows
                                     Purpose
                                     Deployment environment for backend server,
                                     DB, and services.

F. Other Tools

Tool Category   Tools                    Purpose
                                         Code tracking and collaboration.
Version Control GitHub / GitLab          API testing, performance testing.
                                         Network protection and monitoring.
Testing Tools   Postman, JMeter          Measuring and tracking the variation in
                                         delay (latency) between data packets.
Security Tools Firewall rules, IDS       Diagram creation.
                                         Designing the network architecture
Packets         Jitter Monitoring
Monitoring

UML Tools       Lucidchart, Draw.io

Network Design Cisco Packet Tracer
3.3.2. Hardware Specification
         This section lists the hardware components required to run, test, and deploy the MSUkaIP

system.
   A. Server Hardware

Component  Minimum           Purpose
Processor  Specification
RAM
Storage    Intel Core i5 / Ryzen 5 Handles backend processes and real-time
                                         communication.

           8 GB              Ensures smooth server operations and multiple
                             connections.

           256 GB SSD        Database storage, message logs, and file transfers.

Network    Gigabit Ethernet  Supports LAN-wide real-time communication.
Interface

B. Client Workstations

Component  Minimum Specification        Purpose
Processor  Intel Core i3 / Ryzen 3
RAM        4 GB                         Running the messaging client smoothly.

Storage    120 GB                       Handles UI rendering and messaging
                                        functions.

                                        Installation of client app and temporary
                                        files.
Network    100 Mbps or Gigabit  Stable LAN connectivity.
Interface  Ethernet

  C. Mobile Devices (Android Smartphones)
Component Minimum Specification Purpose

CPU        64-bit architecture  Handles app performance and real-time
                                messaging.

RAM        4 GB or higher       Smooth app usage and background processes.

Storage    32 GB Internal       Stores app data and cached files.

Connectivity Wi-Fi (2.4/5 GHz)  Connects to LAN via Access Points.

     D. iOS (Phone)
Component Minimum Specification Purpose
Processor  Apple A12 Bionic or  Ensures smooth performance for the iOS client
RAM        higher               app.

           4GB or higher        Handles messaging features and real-time
                                communication.
Storage    32 GB
                                Stores app data and cached files.
Connectivity Wi-Fi (2.4/5 GHz)
                                Provides stable LAN connectivity through access
                                points.

E. Networking Hardware          Specification / Purpose
      Device                    College existing network Structure
      Linkcode                  Supports the topology of the linkcode
      Switch                    Access of client in the web app
      Access Point              Testing Ensures high-speed and stable LAN
      Ethernet Cables           messaging.
      (Cat5e/Cat6)

F. Optional Devices

           Device               Purpose

           VoIP Headsets        For optional voice communication features.

           Backup Storage / NAS For database backups and log archiving.

## 3.4 Testing

         The testing phase ensures that MSUkaIP functions reliably under real-world academic
conditions. It directly supports the project's objective of evaluating system performance and
usability within the CICS LAN environment. Testing focuses on message delivery speed, VoIP
quality, system accessibility, and user satisfaction. It is carried out in two stages: alpha testing by the
researchers, then beta testing by respondents.

         Alpha testing is the testing of the complete system by the researchers themselves, before it
is given to respondents. It has four parts: tests on a real network, a load test of the server, security
testing, and an automated test suite run in two browsers. For the network tests, the researchers set up the
server on an offline network with no internet connection, connect several phones and laptops to it,
and work through a test plan covering access and connection, accounts and security, messaging,
files and voice messages, voice calls, the administrator portal, and the protection of stored data.
For every voice call, the system records the round-trip time, jitter, and packet loss. Each result is
checked against the records the server writes, such as the audit log and the call log. Problems
found are corrected before beta testing begins.

         Beta testing is the testing of the system by the people it is built for. Respondents use the
system and rate it with the questionnaire described in Sections 3.4.1 to 3.4.3.

### 3.4.1 respondents

         Respondents are selected from the College of Information and Computing Sciences to
ensure that the system is tested by its actual end-users. Their experience with digital tools and
familiarity with academic communication provide relevant and accurate feedback.

Respondent Groups:

    1. Students (3rd-4th year IT and CS)
               They frequently rely on online platforms for group work, file sharing, and
                   communication.
               They will evaluate usability, responsiveness, and communication reliability.

    2. Faculty Members
               They assess how the system supports class announcements, academic
                   coordination, and message clarity.

System behavior on the LAN and VoIP performance are not rated by a separate respondent
group. They are measured by the researchers through field tests on the network, reported in
Chapter 4.

A total of 20-30 respondents will participate in functional testing and system evaluation.

### 3.4.2 procedure

System Testing Procedure

      Stage                                        Description
Preparation
             Respondents from the College of Information and Computing Sciences
             (students and faculty) are identified. They are provided with
             instructions and given access to the system within the LAN environment.
Test Execution  Respondents perform the system's core functions, including logging in,
                sending and receiving messages, joining channels, uploading and
Observation     downloading files, and conducting VoIP call tests (if applicable).
Evaluation
Data            System behavior is monitored for speed, usability, connectivity, and errors.
Consolidation   Any issues encountered by the respondents are documented.

                Respondents complete the evaluation questionnaire, providing ratings on
                functionality, usability, performance, and system reliability.

                All responses are compiled, and results are summarized into tables to be
                presented in Chapter 4.

### 3.4.3 tools (questionnaire)

         A structured questionnaire is used to evaluate system performance and user experience.

This tool ensures standardized data collection and aligns with the theories presented in Chapter 2,
particularly the Technology Acceptance Model, whose perceived ease of use and perceived
usefulness correspond to Sections A and D, and Quality of Service and Real-Time Communication
theory, which Sections B and C measure from the user's side.
Questionnaire Components:
A. System Usability

    � Ease of navigating the interface
    � Clarity of functions and menus
    � Comfort level using MSUkaIP for academic communication
B. Functionality
    � Accuracy of message delivery
    � File transfer success rate
    � Quality of voice communication
C. Performance
    � System speed
    � Stability within the CICS LAN
    � Responsiveness under multiple-user access

                42
D. User Satisfaction
    � How well the system met academic communication needs
    � Comparison with internet-dependent messaging platforms

Measurement Tool:
A 5-point Likert Scale is used:
Scale Description
5 Strongly Agree
4 Agree
3 Neutral
2 Disagree
1 Strongly Disagree
This ensures quantifiable results that can be analyzed objectively.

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
