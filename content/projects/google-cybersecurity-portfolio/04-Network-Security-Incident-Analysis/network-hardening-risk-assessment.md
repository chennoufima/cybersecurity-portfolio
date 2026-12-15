# Security Risk Assessment & Network Hardening Plan

## 📌 Project Overview
This project presents a post-incident **Security Risk Assessment** for a social media organization following a major data breach that exposed customer Personally Identifiable Information (PII), including names and physical addresses. Acting in the role of a Security Analyst, I audited the existing network infrastructure, identified critical authentication and traffic-filtering gaps, and designed a prioritized, recurring network hardening strategy aligned with **NIST** best practices.

---

## 🔍 Identified Vulnerabilities
An inspection of the organization's internal network and database infrastructure revealed four critical security gaps:
1. **Shared Employee Credentials:** Staff members share login credentials, eliminating individual accountability and increasing the blast radius of a compromised account.
2. **Default Database Admin Password:** The primary customer database still uses a factory-default administrator password, leaving PII vulnerable to trivial unauthorized access.
3. **Unfiltered Firewall Traffic:** Firewalls lack inbound and outbound traffic rules, allowing unrestricted network communication and potential data exfiltration.
4. **Absence of Multifactor Authentication (MFA):** Systems rely solely on single-factor authentication, making accounts highly susceptible to brute-force, credential-stuffing, and phishing attacks.

---

## 🛡️ Recommended Network Hardening Strategy

| Hardening Control | Target Vulnerability | Implementation Action | Maintenance Cadence |
| :--- | :--- | :--- | :--- |
| **Password Policies & Network Access Privileges** | Shared credentials & default DB admin password | Enforce unique, salted-and-hashed passwords (per NIST guidelines); prohibit credential sharing; immediately reset the database admin password; apply Role-Based Access Control (RBAC). | **Immediate** baseline setup; **Continuous** enforcement; **Quarterly/Biannual** access audits |
| **Multifactor Authentication (MFA)** | Single-factor authentication exposure | Enforce at least two verification factors (password + OTP/authenticator app or hardware token) for all employee and admin logins. | **One-time** deployment; **Continuous** enforcement & onboarding checks |
| **Firewall Maintenance & Port Filtering** | Unfiltered inbound/outbound network traffic | Configure strict ingress/egress firewall rules to allow only essential ports/protocols and block all unauthorized traffic. | **Immediate** rule deployment; **Weekly/Monthly** rule audits & threat updates |

---

## 📊 Risk Remediation & Effectiveness Analysis

### 1. Password Policies & Least-Privilege Access
* **Effectiveness:** Eliminating shared logins establishes clear audit trails and individual accountability. Enforcing salted and hashed passwords protects stored credentials against offline cracking and brute-force attacks, while immediately replacing the default database password and restricting access by role cuts off direct unauthorized entry to customer PII.

### 2. Multifactor Authentication (MFA)
* **Effectiveness:** Requiring a second verification factor neutralizes compromised passwords. Even if an attacker obtains employee credentials via phishing or credential leaks, access to internal networks and the customer database remains blocked without the physical token or one-time code.

### 3. Firewall Maintenance & Port Filtering
* **Effectiveness:** Port filtering shrinks the network attack surface by closing unused entry points. Strict inbound and outbound firewall rules prevent unauthorized external connections from reaching internal servers and block malicious outbound data exfiltration.

---

## 🛠️ Skills & Frameworks Demonstrated
* **Security Operations:** Risk Assessment, Vulnerability Identification, Incident Remediation
* **Network Hardening:** Firewall Rule Configuration, Port Filtering, Access Control (RBAC), MFA Deployment
* **Standards & Compliance:** NIST Password Guidelines, PII Protection
