# 🛡️ Incident Handler's Journal — Detection & Response Portfolio

**Program:** Google Cybersecurity Professional Certificate — *Course 6: Sound the Alarm: Detection and Response*  
**Core Competencies:** SOC Tier 1 Alert Triage · Packet Capture & Protocol Analysis · Threat Intelligence & IoC Enrichment · NIDS Rule Inspection · SIEM Log Querying · NIST Incident Response Lifecycle

---

## 📋 Overview & Entry Index

This repository documents hands-on incident response scenarios, packet captures, threat intelligence lookups, intrusion detection rule validation, and post-incident reviews completed during Course 6. Each entry follows a structured **5 W's** investigative framework paired with operational takeaways.

| Entry | Date | Incident / Lab Focus | Primary Tools & Frameworks |
| :--- | :--- | :--- | :--- |
| [**Entry 1**](#entry-1--ransomware-incident-analysis-healthcare-clinic) | Sept 20, 2026 | Healthcare Clinic Ransomware Attack | NIST IR Lifecycle, Incident Journal |
| [**Entry 2**](#entry-2--network-traffic-capture--packet-analysis) | Dec 15, 2026 | Live Packet Capture & Protocol Inspection | `tcpdump`, Wireshark, Linux Bash (`curl`, `ifconfig`) |
| [**Entry 3**](#entry-3--threat-intelligence--ioc-enrichment) | Dec 15, 2026 | Malicious Attachment Hash & IoC Investigation | VirusTotal, IDS, Pyramid of Pain, MITRE ATT&CK |
| [**Entry 4**](#entry-4--soc-tier-1-phishing-triage--escalation) | Dec 15, 2026 | SOC Phishing Playbook Triage & Escalation | Phishing Playbook, SOC Ticketing System, VirusTotal |
| [**Entry 5**](#entry-5--post-incident-review-e-commerce-data-breach) | Dec 15, 2026 | Post-Incident Review: Forced Browsing Breach | Web Server Logs, Vulnerability Scanners, Access Controls |
| [**Entry 6**](#entry-6--nids-signature-inspection--siem-log-analysis) | Dec 15, 2026 | Suricata Rule Testing & SIEM Telemetry Queries | Suricata (`eve.json`), `jq`, Splunk (SPL), Google SecOps (UDM) |

---

## Entry 1 — Ransomware Incident Analysis (Healthcare Clinic)

* **Date:** September 20, 2026
* **Description:** Review and documentation of a ransomware security incident at a small U.S. primary-care health clinic initiated by a targeted phishing campaign.
* **Tools & Frameworks:** Incident Handler's Journal, NIST Incident Response Lifecycle

### The 5 W's
* **Who:** An organized group of threat actors known to target organizations in the healthcare and transportation industries.
* **What:** Employees received targeted phishing emails containing a malicious attachment. Upon downloading and opening the attachment, malware was installed on their workstations, enabling attackers to deploy ransomware that encrypted critical files and patient medical records, halted business operations, and displayed a ransom note demanding payment for the decryption key.
* **When:** Tuesday morning at approximately 9:00 a.m.
* **Where:** A small U.S. healthcare clinic specializing in primary-care services.
* **Why:** Attackers exploited human vulnerability through targeted phishing emails to gain initial network access and extort the clinic financially.

> **Key Takeaways:** Isolate infected endpoints immediately to prevent lateral movement, maintain and verify offline or segmented backups to restore operations without paying a ransom, and evaluate regulatory breach-notification obligations (such as HIPAA) whenever patient medical records are compromised.

---

## Entry 2 — Network Traffic Capture & Packet Analysis

* **Date:** December 15, 2026 *(Course 6, Module 2 Labs)*
* **Description:** Hands-on network traffic capture and packet analysis using `tcpdump` on Linux (`eth0`) and Wireshark (`sample.pcap`) to inspect protocol layers, DNS resolution, and HTTP web traffic.
* **Tools Used:** Wireshark, `tcpdump`, Linux Bash (`ifconfig`, `curl`)

### Commands & Display Filters Used
```bash
# Capture 9 live HTTP packets on eth0 without hostname/port resolution
sudo tcpdump -i eth0 -nn -c9 port 80 -w capture.pcap
```
* **Wireshark Display Filters:** `ip.addr == 142.250.1.139`, `eth.addr == 42:01:ac:15:e0:02`, `udp.port == 53`, `tcp.port == 80`, `tcp contains "curl"`

### The 5 W's
* **Who:** Security analyst investigating baseline network communications and web browsing traffic in a Linux and Windows virtual lab environment.
* **What:** Captured live HTTP port 80 packets on interface `eth0` while generating traffic to `opensource.google.com` via `curl`, and analyzed `sample.pcap` in Wireshark using targeted display filters to inspect Frame, Ethernet II, IPv4, TCP, UDP, DNS, and HTTP layers.
* **When:** December 15, 2026.
* **Where:** On the `eth0` network interface of a Linux VM and within Wireshark on a Windows VM inspecting `sample.pcap`.
* **Why:** To establish baselines of normal network traffic, decode packet headers and payloads, and identify potential Indicators of Compromise (IoCs) such as command-and-control (C2) channels or data exfiltration.

> **Key Takeaways:** Using the `-nn` flag in `tcpdump` disables hostname and port name resolution, which prevents alerting threat actors via reverse DNS lookups and avoids inaccurate port-to-service assumptions. Combining command-line packet capture (`tcpdump`) with GUI stream reconstruction (Wireshark) supports both rapid triage and deep forensic inspection.

---

## Entry 3 — Threat Intelligence & IoC Enrichment

* **Date:** December 15, 2026
* **Description:** Threat intelligence investigation of a suspicious email attachment's SHA-256 file hash using VirusTotal and mapping of related Indicators of Compromise (IoCs) to the Pyramid of Pain.
* **Tools & Frameworks:** VirusTotal, Intrusion Detection System (IDS), Pyramid of Pain, MITRE ATT&CK
* **Analyzed SHA-256 Hash:** `54e6ea47eb04634d3e87fd7787e2136ccfbcc80ade34f246a12cf93bab527f6b`

### The 5 W's
* **Who:** An external threat actor who sent a phishing email containing a password-protected spreadsheet attachment (with the password provided in the email body) to a financial services employee.
* **What:** The employee downloaded and opened the password-protected spreadsheet, executing a malicious payload that dropped multiple unauthorized executable files and triggered an IDS alert. Querying the SHA-256 hash on VirusTotal verified the file as malicious via vendor detections, community score, sandbox behavior, and contacted network relations.
* **When:** Email received at 1:11 p.m., file opened at 1:13 p.m., unauthorized executables created at 1:15 p.m., and IDS alert generated at 1:20 p.m.
* **Where:** On an employee's workstation at a financial services company.
* **Why:** Password-protecting the malicious attachment bypassed automated gateway malware inspection, relying on the recipient to unlock and execute the payload.

> **Key Takeaways:** Never upload confidential or personal files directly to public threat intelligence repositories like VirusTotal; search using cryptographic hashes instead. Mapping IoCs across the Pyramid of Pain—from hashes and IP addresses up to host artifacts and MITRE ATT&CK TTPs—helps security teams disrupt attacker behaviors more effectively.

---

## Entry 4 — SOC Tier 1 Phishing Triage & Escalation

* **Date:** December 15, 2026
* **Description:** Standardized alert triage and incident response following an organizational Phishing Playbook and flowchart to evaluate and escalate a verified malicious attachment ticket.
* **Tools Used:** Phishing Playbook (with flowchart), Alert Ticketing System, VirusTotal

### The 5 W's
* **Who:** A malicious actor conducting a targeted phishing campaign against a financial services employee using sender impersonation and a malicious spreadsheet attachment.
* **What:** Acting as a Tier 1 SOC analyst, updated the alert ticket status to **Investigating**, evaluated alert severity, sender inconsistencies, message body anomalies, and the confirmed malicious attachment hash (`54e6ea47eb04634d3e87fd7787e2136ccfbcc80ade34f246a12cf93bab527f6b`), and escalated the ticket to Tier 2 / Incident Response with documented evidence.
* **When:** Following the 1:20 p.m. IDS detection of unauthorized executable creation on the affected employee's computer.
* **Where:** Within the Security Operations Center (SOC) ticketing system protecting the financial services organization's network.
* **Why:** A confirmed true-positive malicious payload executed on a corporate endpoint, requiring immediate containment, eradication, and deeper forensic investigation beyond Tier 1 scope.

> **Key Takeaways:** Incident response playbooks eliminate guesswork under pressure and ensure consistent triage decisions. Writing concise, evidence-backed ticket comments enables Tier 2 analysts and incident coordinators to act without duplicating initial verification work.

---

## Entry 5 — Post-Incident Review: E-Commerce Data Breach

* **Date:** December 15, 2026
* **Description:** Post-incident review of a Final Report analyzing a major e-commerce data breach affecting over one million customer records.
* **Tools & Mechanisms:** Web server logs, Vulnerability scanners, Server-side access controls, Post-incident Final Report

### The 5 W's
* **Who:** An external threat actor who exploited an access-control vulnerability in the company's e-commerce web application.
* **What:** The attacker used forced browsing to access restricted resources on the e-commerce website, exfiltrating personal data belonging to over one million users. Post-incident remediation included implementing stronger access controls, scheduling routine vulnerability scans, and providing identity protection services to affected customers.
* **When:** Prior to onboarding as a Tier 1 SOC analyst (reviewed during first-week training).
* **Where:** On the e-commerce web application infrastructure of a mid-sized retail company (where online sales account for 80% of revenue).
* **Why:** Missing server-side access-control enforcement enabled forced browsing to unauthorized pages and customer records.

> **Key Takeaways:** Post-incident reviews and lessons-learned meetings focus on closing systemic security and process gaps—such as routine vulnerability scanning and access-control hardening—rather than assigning personal blame, completing the cyclical NIST Incident Response Lifecycle.

---

## Entry 6 — NIDS Signature Inspection & SIEM Log Analysis

* **Date:** December 15, 2026 *(Course 6, Module 4 Labs & Readings)*
* **Description:** NIDS signature inspection and log analysis using Suricata (`fast.log` and `eve.json`), alongside log ingestion and query methods in Splunk (SPL) and Google SecOps / Chronicle (UDM).
* **Tools Used:** Suricata (NIDS/IPS), `jq`, Splunk (SPL), Google SecOps / Chronicle (UDM)

### Suricata Execution & Telemetry Inspection
```bash
# Run Suricata offline against sample.pcap using custom detection rules
sudo suricata -r sample.pcap -S custom.rules -k none
```
* **Rule Syntax Inspected (`custom.rules`):** Action, Header, and Rule Options (`alert http $HOME_NET any ->$EXTERNAL_NET any (msg:"GET on wire"; ...)`)
* **JSON Parsing (`jq`):** Filtered `/var/log/suricata/eve.json` to correlate `flow_id` values, alert signatures (`"GET on wire"`), protocols, and destination IPs (`142.250.1.139` and `142.250.1.102`).
* **SIEM Schema Fields:** Splunk SPL and Google SecOps / Chronicle UDM (`metadata.event_type`, `security_result.action`).

### The 5 W's
* **Who:** Security analyst testing custom Suricata detection rules against captured network traffic (`sample.pcap`) and practicing SIEM log querying.
* **What:** Inspected Suricata rule syntax in `custom.rules`, executed Suricata against `sample.pcap`, parsed `eve.json` with `jq` to correlate multi-event network flows, and examined SIEM log collection, normalization, and targeted queries in Splunk SPL and Chronicle UDM.
* **When:** December 15, 2026.
* **Where:** On a Linux security workstation monitoring traffic between `$HOME_NET` (`172.21.224.0/20`) and `$EXTERNAL_NET`.
* **Why:** To validate signature-based intrusion detection rules, correlate multi-event network flows using unique `flow_id` identifiers, and perform fast, targeted SIEM queries during incident investigations.

> **Key Takeaways:** While `fast.log` offers quick alert checks, `eve.json` provides structured, verbose JSON telemetry ideal for SIEM ingestion and `flow_id` correlation. Constructing specific SIEM queries with narrow time ranges and normalized fields (such as UDM) speeds up investigations and minimizes alert noise.

