# Security Incident Report: Web Compromise, Malicious Redirect & Brute Force Investigation

**Analyst:** Mohamed Aymen Chennoufi  
**Role:** Cybersecurity Analyst (Incident Response & Traffic Analysis)  
**Target Domain:** `yummyrecipesforme.com`  
**Malicious Redirect Domain:** `greatrecipesforme.com`  
**Tools & Frameworks:** `tcpdump`, TCP/IP Model, HTTP/1.1, DNS, Root Cause Analysis (RCA)

---

## Executive Summary

An unauthorized threat actor—identified as a disgruntled former employee—compromised the administrative panel of `yummyrecipesforme.com` via a brute force attack against a default password. Once authenticated, the actor injected malicious JavaScript into the website's source code to prompt visitors to download and execute an unauthorized binary disguised as a browser update, subsequently changing the administrative password to lock out the legitimate owner.

Using an isolated sandbox environment and `tcpdump` packet captures, I analyzed the network traffic flow, mapped the attack lifecycle across the TCP/IP protocol stack, confirmed the redirect behavior to `greatrecipesforme.com`, and formulated an authentication hardening recommendation to prevent future credential-guessing attacks.

---

## 1. Network Protocols Identified (TCP/IP Model)

Packet capture analysis (`tcpdump`) revealed four core network protocols governing the client-to-server connection and subsequent malicious redirection:

| Protocol | TCP/IP Layer | Port(s) | Role in Incident |
| :--- | :--- | :--- | :--- |
| **DNS** (Domain Name System) | Application | `53` (`dns.google.domain`) | Resolved `yummyrecipesforme.com` to `203.0.113.22` and later resolved the spoofed redirect domain `greatrecipesforme.com` to `192.0.2.172` (`192.0.2.17` in raw capture). |
| **HTTP** (Hypertext Transfer Protocol) | Application | `80` (`.http`) | Executed `HTTP/1.1 GET /` requests to retrieve webpage resources, deliver the malicious executable download, and load `greatrecipesforme.com`. |
| **TCP** (Transmission Control Protocol) | Transport | Ephemeral `36086`, `56378` $\rightarrow$ `80` | Established reliable sessions via three-way handshakes (`SYN [S]`, `SYN-ACK [S.]`, `ACK [.]`) and transmitted application payloads (`PSH-ACK [P.]`). |
| **IP** (Internet Protocol) | Internet | N/A | Routed packets between the sandbox host (`your.machine`) and destination web servers (`203.0.113.22` and `192.0.2.172`). |

### Key `tcpdump` Packet Capture Evidence

```text
# 1. Initial DNS resolution for legitimate domain
14:18:32.192571 IP your.machine.52444 > dns.google.domain: 35084+ A? yummyrecipesforme.com. (24)
14:18:32.204388 IP dns.google.domain > your.machine.52444: 35084 1/0/0 A 203.0.113.22 (40)

# 2. TCP three-way handshake & HTTP/1.1 GET request to legitimate server (Port 80)
14:18:36.786501 IP your.machine.36086 > yummyrecipesforme.com.http: Flags [S], seq 2873951608, win 65495, length 0
14:18:36.786517 IP yummyrecipesforme.com.http > your.machine.36086: Flags [S.], seq 3984334959, ack 2873951609, win 65483, length 0
14:18:36.786589 IP your.machine.36086 > yummyrecipesforme.com.http: Flags [P.], seq 1:74, ack 1, win 512, length 73: HTTP: GET / HTTP/1.1

# 3. Secondary DNS query triggered by malware payload (Redirect domain)
14:20:32.192571 IP your.machine.52444 > dns.google.domain: 21899+ A? greatrecipesforme.com. (24)
14:20:32.204388 IP dns.google.domain > your.machine.52444: 21899 1/0/0 A 192.0.2.17 (40)

# 4. New TCP session & HTTP/1.1 GET request to spoofed website (New ephemeral port 56378)
14:25:29.576493 IP your.machine.56378 > greatrecipesforme.com.http: Flags [S], seq 1020702883, win 65495, length 0
14:25:29.576590 IP your.machine.56378 > greatrecipesforme.com.http: Flags [P.], seq 1:74, ack 1, win 512, length 73: HTTP: GET / HTTP/1.1
