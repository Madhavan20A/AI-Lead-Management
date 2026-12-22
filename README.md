# 🚀 AI Lead Management System

An AI-powered Customer Enquiry and Lead Management Automation System built using **n8n, Ollama, Qwen3, and Web Technologies**.

## 📌 Project Overview

AI Lead Management is an automation solution designed to simplify customer enquiry handling.

It automatically collects customer information, analyzes enquiries using a local Large Language Model (LLM), categorizes customer requirements, assigns priority, and generates professional email responses.

## ✨ Key Features

- 🌐 Website-based customer enquiry form.
- 🔗 Webhook integration with n8n.
- 📊 Automatic customer data storage.
- 🤖 AI-powered enquiry analysis.
- 🎯 Automatic priority classification (High, Medium, Low).
- 📝 AI-generated customer response.
- 📧 Automated email notifications using Gmail.
- 🔒 Local LLM integration using Ollama.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML | Website structure |
| CSS | Website styling |
| JavaScript | Frontend functionality |
| n8n | Workflow automation |
| Ollama | Local LLM execution |
| Qwen3 | AI enquiry analysis |
| Gmail API | Automated email delivery |
| Webhooks | Frontend-backend communication |

## ⚙️ How It Works

1. Customer submits an enquiry through the website.
2. n8n Webhook receives the submitted information.
3. Customer details are stored in an n8n Data Table.
4. Ollama and Qwen3 analyze the enquiry.
5. AI identifies the category, priority, and summary.
6. AI generates a professional customer response.
7. Analysis results are stored in the data table.
8. Gmail automatically sends the response to the customer.

## 📂 Project Structure

```text
AI-Lead-Management/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Docker Desktop
- n8n
- Ollama
- Qwen3 model
- Web browser

### Setup

**1. Clone the repository**

```bash
git clone https://github.com/Madhavan20A/AI-Lead-Management.git
```

**2. Navigate to the project folder**

```bash
cd AI-Lead-Management
```

**3. Start the local website**

Open `index.html` in your browser.

**4. Configure n8n**

- Create the required automation workflow.
- Configure the Webhook node.
- Connect the Ollama Chat Model.
- Configure the Data Table and Gmail nodes.
- Set the webhook URL in the frontend configuration.

## 🔮 Future Enhancements

- Public cloud deployment.
- Secure API integration.
- Advanced lead analytics dashboard.
- Customer enquiry tracking.
- Improved authentication and security.

## 👨‍💻 Developer

**Madhavan A.**

B.Tech – Artificial Intelligence and Data Science

GitHub: [Madhavan20A](https://github.com/Madhavan20A)

---

⭐ If you find this project interesting, feel free to explore the repository!
