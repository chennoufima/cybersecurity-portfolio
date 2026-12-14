# 🛡️ Incident Handler's Journal

**Framework:** NIST SP 800-61 (Computer Security Incident Handling Guide)  
**Scope:** Security Operations Center (SOC) Triage, Network Packet Analysis, Threat Intelligence, IDS/SIEM Investigation  

---

## 📋 Journal Entries

### Entry #1 — Ransomware Incident Investigation (5 W's)
* **Date:** 2026-12-02
* **Entry:** #1
* **Description:**  
  Documented a simulated healthcare ransomware incident initiated via phishing, capturing the 5 W's and response actions. This investigation spanned **Detection and Analysis** (identifying the compromise and escalating for technical analysis) and **Containment, Eradication, and Recovery** (isolating affected systems to halt encryption and restore operations).
* **Tool(s) used:**  
  Incident Handler's Journal, NIST Incident Response Lifecycle Framework, Incident Response Playbook
* **The 5 W's:**
  * **Who caused the incident?** An unknown external threat actor (financially motivated cybercriminals).
  * **What happened?** Attackers gained unauthorized access via a phishing email and deployed ransomware that encrypted critical organizational files, leaving a ransom demand for the decryption key.
  * **When did the incident occur?** Tuesday at 9:00 a.m.
  * **Where did the incident happen?** Across internal computer systems at a healthcare organization.
  * **Why did the incident happen?** A successful phishing attack allowed threat actors to compromise user credentials/endpoints and execute malicious encryption payloads for financial extortion.
* **Additional notes:**  
  In critical sectors like healthcare, rapid containment (isolating infected hosts from the network) must immediately follow detection to prevent lateral movement, while external incident response specialists assist with safe eradication and backup recovery.

---

### Entry #2 — Network Packet Capture Analysis
* **Date:** 2026-12-04
* **Entry:** #2
* **Description:**  
  Analyzed a pre-captured network traffic file (`.pcap`) using Wireshark to inspect packet headers, protocols, and anomalous communications. This exercise aligns with the **Detection and Analysis** phase of the NIST Incident Response Lifecycle, where security analysts examine network artifacts to validate alerts and identify suspicious traffic patterns.
* **Tool(s) used:**  
  Wireshark (Network Protocol Analyzer)
* **The 5 W's:**
  * **Who caused the incident?** N/A (Tool and PCAP inspection lab)
  * **What happened?** Inspected HTTP, DNS, and TCP streams inside a `.pcap` file to examine source/destination IP addresses, ports, and payload details.
  * **When did the incident occur?** N/A
  * **Where did the incident happen?** N/A
  * **Why did the incident happen?** N/A
* **Additional notes:**  
  Using display filters (such as `http`, `dns`, or `tcp.stream`) drastically reduces noise during triage. Following TCP streams makes it straightforward to reconstruct application-layer conversations and spot unauthorized transfers.

---

### Entry #3 — Live Packet Capture via CLI
* **Date:** 2026-12-06
* **Entry:** #3
* **Description:**  
  Captured and filtered live network packets from a Linux command-line interface using `tcpdump` to isolate specific protocols and IP traffic. This activity supports the **Detection and Analysis** phase by enabling real-time packet collection and triage when diagnosing potential network intrusions or unauthorized data flows.
* **Tool(s) used:**  
  `tcpdump` (CLI Packet Analyzer), Linux Bash Shell
* **The 5 W's:**
  * **Who caused the incident?** N/A (Tool exploration lab)
  * **What happened?** Executed live network interface captures using filtering flags (`-i`, `-n`, `-c`, `-w`) and saved output to a `.pcap` file for deeper inspection.
  * **When did the incident occur?** N/A
  * **Where did the incident happen?** N/A
  * **Why did the incident happen?** N/A
* **Additional notes:**  
  Unlike Wireshark, `tcpdump` runs natively on headless Linux servers and remote SSH sessions, making it indispensable for capturing volatile network evidence directly on compromised hosts before containment.

---

### Entry #4 — Suspicious File Hash Investigation (5 W's)
* **Date:** 2026-12-08
* **Entry:** #4
* **Description:**  
  Investigated a suspicious email attachment by querying its cryptographic file hash in VirusTotal and documenting the 5 W's. This triage occurred during the **Detection and Analysis** phase of the NIST lifecycle to determine whether the flagged file was a true positive malicious payload requiring containment.
* **Tool(s) used:**  
  VirusTotal, SHA-256 Cryptographic Hashing, SOC Alert Triage Workflow
* **The 5 W's:**
  * **Who caused the incident?** An unknown external threat actor distributing malware via email.
  * **What happened?** A malicious file was downloaded and executed on a workstation, triggering an automated Intrusion Detection System (IDS) alert in the SOC.
  * **When did the incident occur?** At 1:20 p.m., when the IDS generated a high-severity alert.
  * **Where did the incident happen?** On an employee's workstation at a financial services company.
  * **Why did the incident happen?** An employee downloaded and executed an untrusted email attachment, bypassing perimeter awareness controls.
* **Additional notes:**  
  Checking file hashes against threat intelligence platforms like VirusTotal allows analysts to verify Indicators of Compromise (IoCs) safely without executing the binary. Recommended follow-up includes blocking the hash at the endpoint/email gateway and reinforcing phishing awareness training.

---

### Entry #5 — IDS Signature and Alert Log Inspection
* **Date:** 2026-12-10
* **Entry:** #5
* **Description:**  
  Examined Intrusion Detection System (IDS) custom rules, signatures, and alert logs using Suricata to identify unauthorized network activity. This activity falls under **Preparation** (tuning detection rules) and **Detection and Analysis** (parsing alert telemetry and packet payloads to confirm malicious behavior).
* **Tool(s) used:**  
  Suricata (NIDS/IPS), Linux Command Line (`eve.json` / `fast.log`)
* **The 5 W's:**
  * **Who caused the incident?** N/A (Detection engineering and log analysis lab)
  * **What happened?** Reviewed Suricata rule syntax (action, protocol, source/destination IPs and ports, rule options like `msg`, `content`, and `sid`) and correlated triggered alerts in `fast.log` and `eve.json`.
  * **When did the incident occur?** N/A
  * **Where did the incident happen?** N/A
  * **Why did the incident happen?** N/A
* **Additional notes:**  
  Understanding how signature-based detection maps to packet content helps SOC analysts distinguish true positives from false positives and fine-tune noisy rules.

---

### Entry #6 — SIEM Log Querying and Event Correlation
* **Date:** 2026-12-12
* **Entry:** #6
* **Description:**  
  Executed targeted search queries across security event logs in Splunk and Google Security Operations (Chronicle) to investigate anomalous authentication and network events. This work supports **Detection and Analysis** by correlating multi-source SIEM telemetry to reconstruct an attack timeline and scope affected assets.
* **Tool(s) used:**  
  Splunk (SPL), Google Security Operations / Chronicle (UDM Search)
* **The 5 W's:**
  * **Who caused the incident?** N/A (SIEM investigation lab)
  * **What happened?** Filtered high-volume log sources using Search Processing Language (SPL) and Unified Data Model (UDM) queries to isolate failed logins, suspicious IP addresses, and process execution events.
  * **When did the incident occur?** N/A
  * **Where did the incident happen?** N/A
  * **Why did the incident happen?** N/A
* **Additional notes:**  
  Centralizing logs in a SIEM transforms isolated host and network alerts into a cohesive timeline, accelerating root-cause analysis and reducing Mean Time to Detect (MTTD).

---

## 🧠 Reflections / Notes

1. **Were there any specific activities that were challenging for you? Why or why not?**  
   Working with `tcpdump` on the command line was initially challenging because mastering packet-filtering syntax and flags required precision. After carefully reviewing the documentation and testing filter expressions step by step, I successfully isolated the target traffic. This reinforced the value of methodical troubleshooting during live incident triage.

2. **Has your understanding of incident detection and response changed since taking this course?**  
   Yes, my perspective shifted from viewing incident response as purely technical troubleshooting to understanding it as a structured, repeatable lifecycle. Applying the NIST framework showed how clear documentation, defined roles, and standardized playbooks prevent costly mistakes under pressure. Thorough logging is just as critical as technical containment.

3. **Was there a specific tool or concept that you enjoyed the most? Why?**  
   I enjoyed network traffic analysis with Wireshark and Suricata IDS log inspection the most. Tracing how a single malicious payload or suspicious connection appears across raw packet headers and automated IDS alerts bridges theory with real-world defense. Correlating packet-level evidence with SIEM queries makes threat hunting tangible.
