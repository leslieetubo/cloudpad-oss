import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from config import settings
from typing import List, Dict, Any

def send_email(to_email: str, subject: str, html_content: str):
    """
    Generic function to send an email via SMTP.
    """
    if not settings.SMTP_HOST or not settings.SMTP_USER:
        print(f"SMTP not configured, skipping email to {to_email}")
        return

    try:
        msg = MIMEMultipart("alternative")
        msg["From"] = settings.EMAILS_FROM_EMAIL
        msg["To"] = to_email
        msg["Subject"] = subject
        msg.add_header('List-Unsubscribe', f'<{settings.FRONTEND_URL}/settings/notifications>')
        msg.add_header('X-Entity-Ref-ID', 'CloudPad-Updates') # Hint for categorization

        # Attach HTML content
        part = MIMEText(html_content, "html")
        msg.attach(part)

        # Connect to SMTP Server
        server = smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT)
        server.starttls()
        server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
        server.sendmail(settings.EMAILS_FROM_EMAIL, to_email, msg.as_string())
        server.quit()
        
        print(f"Email sent to {to_email}: {subject}")
    except Exception as e:
        print(f"SMTP failed, trying Brevo API... Error: {e}")
        if settings.BREVO_API_KEY:
            send_via_brevo_api(to_email, subject, html_content)
        else:
            print("No Brevo API key configured.")

def send_via_brevo_api(to_email: str, subject: str, html_content: str):
    """
    Sends email via Brevo HTTP API.
    """
    import httpx
    
    url = "https://api.brevo.com/v3/smtp/email"
    headers = {
        "accept": "application/json",
        "api-key": settings.BREVO_API_KEY,
        "content-type": "application/json"
    }
    payload = {
        "sender": {"email": settings.EMAILS_FROM_EMAIL},
        "to": [{"email": to_email}],
        "subject": subject,
        "htmlContent": html_content
    }
    
    try:
        # Use sync for now as this is often called in threaded background tasks
        with httpx.Client() as client:
            response = client.post(url, json=payload, headers=headers)
            if response.status_code in [200, 201, 202]:
                print(f"BSMTP (API) Email sent to {to_email}")
            else:
                print(f"Brevo API failed: {response.status_code} {response.text}")
    except Exception as e:
        print(f"Brevo API Exception: {e}")


def _get_base_template(title: str, body_content: str) -> str:
    """
    Returns a full HTML email styled with CloudPad minimalist branding.
    Style: Minimalist card layout, aligned logo, clean typography.
    """
    return f"""
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
        <style>
          body {{ 
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; 
            background-color: #ffffff; 
            margin: 0; 
            padding: 0; 
            -webkit-font-smoothing: antialiased; 
            color: #09090b;
          }}
          .wrapper {{
            width: 100%;
            background-color: #ffffff;
            padding: 40px 0;
            display: flex;
            justify-content: center;
          }}
          .container {{ 
            width: 100%;
            max-width: 600px; 
            margin: 0 auto; 
            background-color: #ffffff; 
            border: 1px solid #e4e4e7;
            border-radius: 12px; 
            box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1);
            overflow: hidden; 
            border-top: 4px solid #18181b;
          }}
          .content {{ 
            padding: 40px; 
          }}
          .header {{
            display: flex;
            align-items: center;
            margin-bottom: 32px;
          }}
          .logo-text {{
            font-size: 18px;
            font-weight: 700;
            color: #09090b;
            margin-left: 10px;
          }}
          h2 {{ 
            color: #09090b;
            font-size: 24px; 
            font-weight: 700; 
            margin: 0 0 24px 0;
            letter-spacing: -0.025em;
          }}
          p {{ 
            font-size: 15px; 
            line-height: 1.6; 
            color: #52525b; 
            margin: 0 0 16px 0;
          }}
          .button {{ 
            display: inline-block; 
            background-color: #18181b; 
            color: #ffffff !important; 
            padding: 12px 24px; 
            border-radius: 6px; 
            text-decoration: none; 
            font-weight: 500; 
            font-size: 14px;
            margin-top: 24px; 
            text-align: center; 
          }}
          .callout {{
             background-color: #fafafa;
             border: 1px solid #e4e4e7;
             border-radius: 8px;
             padding: 16px 20px;
             margin: 24px 0;
          }}
          .footer {{ 
            padding: 24px 40px; 
            background-color: #fafafa;
            border-top: 1px solid #e4e4e7;
            font-size: 12px; 
            color: #a1a1aa; 
          }}
          .footer a {{ color: #71717a; text-decoration: none; margin-right: 12px; }}
          ul {{ padding-left: 20px; margin: 16px 0; }}
          li {{ margin-bottom: 8px; color: #52525b; font-size: 15px; }}
        </style>
      </head>
      <body>
        <div class="wrapper">
            <div class="container">
              <div class="content">
                <table class="header" role="presentation" border="0" cellpadding="0" cellspacing="0" style="width: 100%;">
                  <tr>
                    <td style="vertical-align: middle;">
                       <img src="{settings.FRONTEND_URL}/favicon.png" width="32" height="32" alt="CloudPad" style="display: block; border-radius: 6px;">
                    </td>
                    <td style="vertical-align: middle; padding-left: 12px;">
                       <span class="logo-text">CloudPad</span>
                    </td>
                  </tr>
                </table>
                
                {body_content}
              </div>
              
              <div class="footer">
                <p style="margin: 0 0 8px 0;">&copy; 2025 CloudPad. All rights reserved.</p>
                <div>
                   <a href="#">Unsubscribe</a> 
                   <a href="{settings.FRONTEND_URL}/terms">Terms</a> 
                   <a href="{settings.FRONTEND_URL}/privacy">Privacy</a>
                </div>
              </div>
            </div>
        </div>
      </body>
    </html>
    """

def send_welcome_email(user_email: str, user_name: str):
    """
    Sends a welcome email to new users.
    """
    subject = "Welcome to CloudPad"
    
    body = f"""
        <h2>Welcome aboard, {user_name}</h2>
        <p>We're thrilled to have you. CloudPad is designed to make your infrastructure as code journey visual, intuitive, and efficient.</p>
        
        <p><strong>Here is how to get started:</strong></p>
        <ul>
            <li>Create your first private project</li>
            <li>Drag and drop AWS resources onto the canvas</li>
            <li>Export your design to Terraform instantly</li>
        </ul>
        
        <a href="{settings.FRONTEND_URL}/projects" class="button">Start Building</a>
    """
    
    html_content = _get_base_template("Welcome", body)
    send_email(user_email, subject, html_content)


def send_upgrade_email(user_email: str):
    """
    Sends a confirmation email upon account upgrade.
    """
    subject = "Your account has been upgraded"
    
    body = f"""
        <h2>You are now a Pro</h2>
        <p>Thank you for upgrading to CloudPad Pro. Your account has been successfully updated.</p>
        
        <div class="callout">
            <p style="margin:0; font-weight:600; color:#18181b; font-size: 15px;">Your new benefits:</p>
            <ul style="margin: 8px 0 0 0; padding-left: 20px;">
                <li>Unlimited Private Projects</li>
                <li>Advanced AI Architecture Analysis</li>
                <li>Priority Support Channel</li>
            </ul>
        </div>
        
        <a href="{settings.FRONTEND_URL}/dashboard" class="button">Go to Dashboard</a>
    """
    
    html_content = _get_base_template("Upgraded", body)
    send_email(user_email, subject, html_content)

def send_invite_email(user_email: str, inviter_name: str, project_name: str, invite_link: str = None):
    """
    Sends an invitation email to join a project.
    """
    subject = f"{inviter_name} invited you to {project_name}"
    link = invite_link if invite_link else f"{settings.FRONTEND_URL}/projects"
    
    body = f"""
        <h2>Join the team on CloudPad</h2>
        <p><strong>{inviter_name}</strong> has invited you to collaborate on the project <strong>{project_name}</strong>.</p>
        
        <p>CloudPad allows you to visualize, design, and deploy infrastructure together in real-time.</p>
        
        <a href="{link}" class="button">Accept Invitation</a>
    """
    
    html_content = _get_base_template("Team Invitation", body)
    send_email(user_email, subject, html_content)

def send_audit_email(user_email: str, project_name: str, issues: List[Dict[str, Any]]):
    """
    Sends an AI Audit summary email with detailed findings.
    """
    issues_count = len(issues)
    subject = f"Audit Report: {project_name}"
    
    # Generate list of top issues
    issues_html = ""
    # Sort by severity (High -> Medium -> Low)
    severity_map = {"high": 0, "medium": 1, "low": 2}
    sorted_issues = sorted(issues, key=lambda x: severity_map.get(x.get("severity", "low"), 3))
    
    # Take top 2 (User Request)
    for issue in sorted_issues[:2]:
        sev = issue.get('severity', 'low')
        # Minimalist dot colors
        color = "#e11d48" if sev == "high" else "#d97706" if sev == "medium" else "#059669"
        
        issues_html += f"""
        <div style="border-bottom: 1px solid #f4f4f5; padding: 16px 0;">
            <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 6px;">
                <span style="height: 8px; width: 8px; border-radius: 50%; background-color: {color}; display: inline-block;"></span>
                <span style="font-weight: 700; font-size: 12px; color: {color}; text-transform: uppercase; letter-spacing: 0.05em;">{sev}</span>
                <span style="font-size: 13px; color: #a1a1aa;">&bull; {issue.get('category')}</span>
            </div>
            <p style="margin: 0; font-weight: 500; font-size: 15px; color: #18181b;">{issue.get('title')}</p>
        </div>
        """
        
    if issues_count > 2:
        issues_html += f"""
        <div style="text-align: left; margin-top: 16px; font-size: 13px; color: #a1a1aa;">
            + {issues_count - 2} more issues...
        </div>
        """

    body = f"""
        <h2>Architecture Audit Results</h2>
        <p>Merlin AI has finished analyzing <strong>{project_name}</strong>.</p>
        
        <div class="callout" style="border-left: 3px solid #e11d48; background-color: #fff1f2; border-color: #ffe4e6; padding: 20px;">
            <p style="margin: 0; font-weight: 700; color: #be123c; font-size: 16px;">{issues_count} Potential Issues Found</p>
            <p style="margin: 4px 0 0 0; font-size: 14px; color: #4b5563;">Review the findings to improve security and reliability.</p>
        </div>
        
        <div style="margin: 32px 0;">
            {issues_html}
        </div>
        
        <a href="{settings.FRONTEND_URL}/projects" class="button">View Full Report</a>
    """
    
    html_content = _get_base_template("Audit Report", body)
    send_email(user_email, subject, html_content)


def send_drift_email(user_email: str, project_name: str, drift_results: Dict[str, Any]):
    """
    Sends a drift detection or policy compliance alert.
    """
    status = drift_results.get("status", "Unknown")
    total_resources = drift_results.get("total_resources", 0)
    drifted_count = drift_results.get("drifted_count", 0)
    
    subject = f"Drift Detected: {project_name}"
    
    body = f"""
        <h2>Configuration Drift Detected</h2>
        <p>We detected changes in infrastructure for <strong>{project_name}</strong> that differ from your Terraform state.</p>
        
        <div class="callout" style="border-left: 3px solid #f97316; background-color: #fff7ed; border-color: #ffedd5;">
            <p style="margin: 0; font-weight: 700; color: #c2410c; font-size: 16px;">{drifted_count} Resources Drifted</p>
            <p style="margin: 4px 0 0 0; font-size: 14px; color: #4b5563;">Out of {total_resources} monitored resources.</p>
        </div>
        
        <p>Please reconcile your state to prevent unexpected downtime.</p>
        
        <a href="{settings.FRONTEND_URL}/projects" class="button">Review Drift</a>
    """
    
    html_content = _get_base_template("Drift Alert", body)
    send_email(user_email, subject, html_content)

def send_cost_alert_email(user_email: str, user_name: str, project_name: str, cost: float, threshold: float = 100.0):
    """
    Sends a high cost alert email.
    """
    subject = f"Alert: High Usage on {project_name}"
    
    body = f"""
        <h2>Cost Threshold Exceeded</h2>
        <p>Hi {user_name},</p>
        <p>Your project <strong>{project_name}</strong> has estimated monthly costs exceeding your alert threshold.</p>
        
        <div class="callout" style="border-left: 3px solid #d97706; background-color: #fffbeb; border-color: #fef3c7;">
            <p style="margin: 0; font-size: 13px; color: #92400e; font-weight: 600; text-transform: uppercase;">Current Estimate</p>
            <p style="margin: 4px 0 0 0; color: #b45309; font-size: 24px; font-weight: 700;">${cost:,.2f} <span style="font-size:14px; font-weight:400; color:#92400e;">/ month</span></p>
            <p style="margin: 4px 0 0 0; color: #78350f; font-size: 13px;">Threshold: ${threshold:,.2f}</p>
        </div>
        
        <a href="{settings.FRONTEND_URL}/projects" class="button">Optimize Costs</a>
    """
    
    html_content = _get_base_template("Cost Alert", body)
    send_email(user_email, subject, html_content)

def send_export_ready_email(user_email: str, project_name: str, download_link: str = "#"):
    """
    Sends a notification when Terraform export is ready.
    """
    subject = f"Export Ready: {project_name}"
    
    body = f"""
        <h2>Your Terraform Code is Ready</h2>
        <p>The infrastructure export for <strong>{project_name}</strong> has been generated successfully.</p>
        
        <p>You can verify this code using <code>terraform plan</code> locally or in your CI/CD pipeline.</p>
        
        <a href="{download_link}" class="button">Download .zip</a>
    """
    
    html_content = _get_base_template("Export Ready", body)
    send_email(user_email, subject, html_content)
