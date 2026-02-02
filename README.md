Data Extractor & Sanitizer Utility
A lightweight Node.js utility designed to parse text files and extract structured information such as emails, URLs, phone numbers, and currency values, while performing basic safety checks against malicious scripts.

 Features
Security Filtering: Pre-scans input for common XSS patterns (e.g., <script>, eval(), javascript:).

Data Masking: Automatically masks sensitive information:

Emails: Partial masking (e.g., jo***@example.com).

Phone Numbers: Redacts all but the last four digits.

Regex Extraction: Scans for:

Global URLs (HTTP/HTTPS).

Social Media Hashtags.

Currency values ($ , £, €).

 Requirements
Node.js (v12.0.0 or higher recommended)

A text file named sample-input.txt in the root directory.

 Installation
Clone this repository or copy the script to your local machine.

Ensure you have an input file ready.
