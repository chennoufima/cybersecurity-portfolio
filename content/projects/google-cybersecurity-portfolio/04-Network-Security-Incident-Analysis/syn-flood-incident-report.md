# Network Security Incident Analysis: TCP SYN Flood DoS Attack

**Analyst:** Mohamed Aymen Chennoufi  
**Role:** Knowledge Manager & Cybersecurity Analyst (Google Cybersecurity Certificate Track)  
**Location:** Tunis, Tunisia  
**Portfolio:** [chennoufima.github.io/cybersecurity-portfolio](https://chennoufima.github.io/cybersecurity-portfolio/)  
**Course Module:** Google Cybersecurity Professional Certificate — Course 4: *Connect and Protect: Networks and Network Security*  
**Tools Used:** Wireshark / Network Packet Capture Logs (`TCP/HTTP`), Spreadsheet Log Analysis  

---

## Executive Summary

During a network availability interruption affecting an internal company web server (`192.0.2.1`), employees experienced connection timeout errors while attempting to access `/sales.html` over HTTPS (port `443`). Packet capture analysis of 174 logged TCP/HTTP events confirmed a **direct, network-level Denial of Service (DoS) SYN flood attack** originating from a single external IP address (`203.0.113.0`). Over a ~48-second capture window, the attacker transmitted 139 uncompleted TCP `SYN` requests, exhausting server connection resources and causing a complete outage for legitimate internal users (`198.51.100.0/24`).

---

## Indicators of Compromise (IoCs) & Traffic Breakdown

| Metric / Indicator | Observed Value | Significance |
| :--- | :--- | :--- |
| **Target Server IP & Port** | `192.0.2.1` (Port `443`) | Company web server hosting `/sales.html` over HTTPS |
| **Malicious Source IP** | `203.0.113.0` (Source Port `54770`) | Single external host generating abnormal `SYN` volume |
| **Legitimate Client Subnet** | `198.51.100.0/24` | Internal employee workstations experiencing timeouts |
| **Attack Traffic Volume** | **150 packets** (`139` `SYN` requests) | Rapid, repeated half-open connection attempts |
| **Failed Legitimate Sessions** | **6 packets** (`5` `RST, ACK`, `1` `504 Gateway Time-out`) | Dropped employee connections due to resource exhaustion |
| **Capture Window** | `3.144521s` – `51.823018s` (Entries `#47`–`#214`) | Complete service unresponsiveness from entry `#125` onward |

---

## Section 1: Attack Identification & Log Findings

* **Potential Explanation for the Connection Timeout:**  
  A network-level Denial of Service (DoS) SYN flood attack targeting the web server (`192.0.2.1`) exhausted its available connection state tables and system resources, preventing it from completing TCP handshakes with legitimate visitors.
* **Evidence from the Packet Logs:**  
  A single external IP address (`203.0.113.0`) sent an abnormal, rapid flood of **139 TCP `[SYN]` packets** to port `443` on `192.0.2.1` over roughly 48 seconds without completing the three-way handshake. As the flood intensified, legitimate employee requests from the `198.51.100.0/24` subnet began failing with TCP `[RST, ACK]` packets and an `HTTP/1.1 504 Gateway Time-out` error. After log entry `#124`, the server stopped responding to legitimate traffic entirely.
* **Incident Classification:**  
  A **direct Denial of Service (DoS) SYN flood attack** originating from a single malicious source (`203.0.113.0`), distinct from a Distributed Denial of Service (DDoS) attack involving multiple distributed hosts.

---

## Section 2: Technical Mechanism & Impact Analysis

### 1. Normal TCP Three-Way Handshake
Before HTTP application traffic can be exchanged over port `443`, a client and server must establish a session using three sequential TCP packets:
1. **`SYN` (Synchronize):** The visitor's device sends an initial TCP `[SYN]` packet to the web server (port `443`) to request a connection.
2. **`SYN, ACK` (Synchronize-Acknowledge):** The web server responds with a `[SYN, ACK]` packet agreeing to the connection and reserves system memory/resources while waiting for confirmation.
3. **`ACK` (Acknowledge):** The visitor's device replies with an `[ACK]` packet acknowledging the server's response, completing the handshake so encrypted HTTP requests (`GET /sales.html`) can begin.

### 2. How a SYN Flood Disrupts the Server
When a malicious actor floods a target with rapid `[SYN]` requests without returning the final `[ACK]` packets, the server is forced to allocate and hold open system resources (half-open connection queues) and network bandwidth for every incomplete session. Once the backlog queue reaches capacity, the server becomes overwhelmed and cannot accept new legitimate connections.

### 3. Timeline of Server Degradation in the Logs
* **Normal Baseline (`#47`–`#51`):** Employee `198.51.100.23` completes a standard three-way handshake and successfully retrieves `/sales.html` (`HTTP/1.1 200 OK`).
* **Attack Initiation (`#52`–`#72`):** Source `203.0.113.0` begins sending repeated `[SYN]` packets from port `54770` to port `443`. Initially, the server still has capacity to serve employee `198.51.100.14` (`#55`–`#62`).
* **Resource Exhaustion & Drops (`#73`–`#124`):** Under sustained `SYN` pressure, the server begins terminating legitimate employee connection attempts (`198.51.100.16`, `198.51.100.5`, `198.51.100.7`, `198.51.100.22`, `198.51.100.9`) with TCP `[RST, ACK]` packets and triggers an `HTTP/1.1 504 Gateway Time-out` (`#77`).
* **Total Service Outage (`#125`–`#214`):** The web server stops responding to legitimate traffic completely; all remaining log entries consist solely of unanswered `[SYN]` flood packets from `203.0.113.0`.

---

## Recommended Mitigations

1. **Ingress Firewall / ACL Filtering:** Immediately block traffic from `203.0.113.0` at the perimeter firewall or upstream router.
2. **Enable SYN Cookies (`tcp_syncookies`):** Configure the web server OS kernel to use SYN cookies so half-open connections do not exhaust the TCP backlog queue.
3. **Rate Limiting & Backlog Tuning:** Apply connection rate-limiting per source IP on port `443` and adjust `net.ipv4.tcp_max_syn_backlog` and `SYN-ACK` retry thresholds to drop incomplete handshakes faster.
