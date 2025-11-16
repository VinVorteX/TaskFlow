# Email Setup Guide for TodoRocket

## Gmail SMTP Configuration

### Step 1: Enable 2-Factor Authentication
1. Go to your Google Account: https://myaccount.google.com/
2. Navigate to **Security**
3. Enable **2-Step Verification** if not already enabled

### Step 2: Generate App-Specific Password
1. Go to: https://myaccount.google.com/apppasswords
2. Select **Mail** as the app
3. Select **Other (Custom name)** as the device
4. Enter "TodoRocket" as the name
5. Click **Generate**
6. Copy the 16-character password (remove spaces)

### Step 3: Configure Environment Variables
Add these to your `src/.env` file:

```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-16-char-app-password
FRONTEND_URL=http://localhost:5173
```

### Step 4: Test the Email Service
1. Start your backend server: `npm run backend:dev`
2. Go to the forgot password page
3. Enter your email address
4. Check your inbox for the password reset email

## Alternative Email Services

### Option 1: SendGrid (Recommended for Production)
```bash
npm install @sendgrid/mail
```

### Option 2: AWS SES
```bash
npm install @aws-sdk/client-ses
```

### Option 3: Mailgun
```bash
npm install mailgun.js form-data
```

## Troubleshooting

### "Invalid login" error
- Make sure you're using an App-Specific Password, not your regular Gmail password
- Verify 2FA is enabled on your Google account

### Emails going to spam
- Add SPF and DKIM records to your domain
- Use a verified sender email address
- Consider using a dedicated email service like SendGrid

### Rate limiting
- Gmail has sending limits (500 emails/day for free accounts)
- For production, use a dedicated email service

## Security Notes
- Never commit your `.env` file to version control
- Use different credentials for development and production
- Rotate your app-specific passwords regularly
- Monitor your email sending logs
