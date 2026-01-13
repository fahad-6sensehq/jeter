export class EmailTemplate {
    static sendVendorEmailHtml(setupPasswordLink: string): string {
        return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <style>
    body {
      margin: 0;
      padding: 20px;
      font-family: Arial, sans-serif;
      background-color: #f5f5f5;
    }

    .container {
      background-color: #ffffff;
      max-width: 600px;
      margin: 0 auto;
      padding: 40px 30px;
      border-radius: 8px;
      box-shadow: 0 0 10px rgba(0,0,0,0.05);
    }

    p {
      font-size: 16px;
      line-height: 2.3;
      margin: 10px 0;
    }

    .link-box {
      background-color: #f3f3f3;
      padding: 12px;
      border-radius: 6px;
      word-break: break-word;
      font-family: monospace;
      font-size: 14px;
      margin: 20px 0;
    }

    .footer {
      font-size: 14px;
      color: #777;
      margin-top: 30px;
    }

    .footer a {
      color: #059669;
      text-decoration: none;
      text-decoration: underline;
    }

    @media (max-width: 600px) {
      body {
        padding: 20px;
      }
      .container {
        padding: 25px 16px;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <div style="text-align: left; margin-bottom: 20px;">
      <img src="https://reelsync-beta-public-bucket.s3.us-east-1.amazonaws.com/logo_reelsync-IthkHd.png"
        alt="ReelSync.io Logo"
        width="150"
        style="display: block;">
    </div>

    <p>Hi,</p>

    <p>You’ve been invited to Reelsync.io to manage & track your projects.</p>

    <p>Before signing in, please set up your account first:</p>
    
    <div>
      <a href="${setupPasswordLink}" 
         target="_blank"
         style="display: inline-block; text-align: center; background-color: #059669; padding: 10px 10px; border-radius: 99px; font-size: 16px; margin: 20px 0; width: 137px; height: 40px; color: #ffffff !important; text-decoration: none !important; line-height: 40px;">
         Set Up Account
      </a>
    </div>
    
    <p>Or</p>
    
    <div class="link-box">
      <a href="${setupPasswordLink}" target="_blank" style="color: #059669; text-decoration: none;">${setupPasswordLink}</a>
    </div>

    <p>Thank you</p>

    <p class="footer">
      Questions or FAQ? Contact us at <a href="mailto:support@reelsync.io">support@reelsync.io</a>.<br />
      For more information about Reelsync.io, visit <a href="https://www.reelsync.io">www.reelsync.io</a>.
    </p>
  </div>
</body>
</html>
`;
    }

    static sendClientInviteEmailHtml(email: string, resetPasswordLink: string): string {
        return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <style>
    body {
      margin: 0;
      padding: 20px;
      font-family: Arial, sans-serif;
      background-color: #f5f5f5;
    }

    .container {
      background-color: #ffffff;
      max-width: 600px;
      margin: 0 auto;
      padding: 40px 30px;
      border-radius: 8px;
      box-shadow: 0 0 10px rgba(0,0,0,0.05);
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 20px;
    }

    .logo img {
      height: 32px;
    }

    h1 {
      font-size: 20px;
      margin-bottom: 20px;
    }

    p {
      font-size: 16px;
      line-height: 2.3;
      margin: 10px 0;
    }
    
    .link-box {
      background-color: #f3f3f3;
      padding: 12px;
      border-radius: 6px;
      word-break: break-all;
      font-family: monospace;
      font-size: 14px;
      margin: 20px 0;
    }

    .footer {
      font-size: 14px;
      color: #777;
      margin-top: 30px;
    }

    .footer a {
      color: #059669;
      text-decoration: none;
      text-decoration: underline;
    }

    @media (max-width: 600px) {
      body {
        padding: 20px;
      }
      .container {
        padding: 25px 16px;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <div style="text-align: left; margin-bottom: 20px;">
<img src="https://reelsync-beta-public-bucket.s3.us-east-1.amazonaws.com/logo_reelsync-IthkHd.png"
        alt="ReelSync.io Logo"
        width="150"
        style="display: block;">
      </div>

    <p>Hi,</p>

    <p>
		You’ve been invited to Reelsync.io to track your project’s status. Sign in with your email '${email}'.
    </p>

    <p>
      Before signing in, please set a strong password using this link:
    </p>
    
    <div class="link-box">
      <a href="${resetPasswordLink}" target="_blank">${resetPasswordLink}</a>
    </div>

    <p>
     Thank you
    </p>

    <p class="footer">
      Questions or FAQ? Contact us at <a href="mailto:support@reelsync.io">support@reelsync.io</a>.
      For more information about Reelsync.io, visit <a href="https://www.reelsync.io">www.reelsync.io</a>.
    </p>
  </div>
</body>
</html>
`;
    }

    static sendUserInviteEmailHtml(firstName: string, roleName: string, invitationLink: string): string {
      return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <style>
    body {
      margin: 0;
      padding: 20px;
      font-family: Inter, sans-serif;
      background-color: #f5f5f5;
    }

    .container {
      background-color: #ffffff;
      max-width: 600px;
      margin: 0 auto;
      padding: 40px 30px;
      border-radius: 8px;
      box-shadow: 0 0 10px rgba(0,0,0,0.05);
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 20px;
    }

    .logo img {
      height: 32px;
    }
    
    

    h1 {
      font-size: 20px;
      margin-bottom: 20px;
      text-align:center;
    }

    p {
      font-size: 16px;
      line-height: 24px;
      color: gray;
      text-align: center;
    }
    
    .link-box {
      word-break: break-all;
      font-size: 14px;
      margin: 20px 0;
      text-align: center;
    }
    .link-box a {
    	color: black;
        text-decoration: underline;
    }

    .footer {
      font-size: 14px;
      color: #777;
      margin-top: 30px;
    }

    .footer a {
      color: #059669;
      text-decoration: none;
      text-decoration: underline;
    }

    @media (max-width: 600px) {
      body {
        padding: 20px;
      }
      .container {
        padding: 25px 16px;
      }
    }
    h3 {
      font-size: 20px;
      font-weight: 400;
      text-align: center;
    }
    h4 {
      text-align: center;
      width: fit-content;
      margin: auto;
    }
  </style>
</head>
<body>
  <div class="container">
    <div style="text-align: center; margin: auto; width: fit-content; margin-bottom: 20px;">
<img src="https://app-beta.htv.vc/htv-logo.png"
        alt="ReelSync.io Logo"
        width="60"
        style="display: block;">
      </div>

    <h3 style="margin-bottom: 0px !important;">Hi, ${firstName}</h3>

    <h3 style="">
		You've been invited to HTV.
    </h3>

    <p style="margin-top: 60px;">
      HTV has invited you to join the organization as an ${roleName}, and we are excited to have you join the team.
    </p>
      <p style="margin-top: 10px;">
      You can get started by going to
    </p>
    
    <div class="link-box">
      <a href="${invitationLink}" target="_blank">${invitationLink}</a>
    </div>
    <div style="width: 100%; text-align: center; margin-bottom: 16px;">
      <h4 style="border-top: 1px solid lightgray; display: inline-block; padding-top: 16px; margin-top: 40px; font-weight: 400;">What is HTV
      </h4>
    </div>
    
    <p style="margin-top: 0px;">
      We invest in and support founders with a maniacal obsession to solve the
biggest challenges in housing.
    </p>
    <div style="text-align: center;">
    	<div>
          <a href="https://x.com/clangfordvc" style="text-decoration: none;">
            <img 
              src="https://app-beta.htv.vc/XLogo.png" 
              alt="xLogo"
              width="24"
              style="display: inline-block;"
            />
          </a>
          <a href="https://www.linkedin.com/in/christopher-langford-87199216/" style="text-decoration: none;">
            <img 
                src="https://app-beta.htv.vc/LinkedinLogo.png" 
                alt="xLogo"
                width="24"
                style="display: inline-block; margin-left: 16px;"
              />
          </a>
          
        </div>
    </div>

    <p style="font-size: 12px;margin-bottom: 0px !important;">
    Copyright © 2025
    </p>
    <p style="font-size: 12px; margin-top: 0px !important;">
    HTV. 520 Elliot St. Charlotte, NC 28202
    </p>
  </div>
</body>
</html>`
    }

    static otherUserInviteEmailHtml(name: string, email: string, resetPasswordLink: string): string {
        return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<style>
  body {
    margin: 0;
    padding: 20px;
    font-family: Arial, sans-serif;
    background-color: #f5f5f5;
  }

  .container {
    background-color: #ffffff;
    max-width: 600px;
    margin: 0 auto;
    padding: 40px 30px;
    border-radius: 8px;
    box-shadow: 0 0 10px rgba(0,0,0,0.05);
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 20px;
  }

  .logo img {
    height: 32px;
  }

  h1 {
    font-size: 20px;
    margin-bottom: 20px;
  }

  p {
    font-size: 16px;
    line-height: 2.3;
    margin: 10px 0;
  }

  .link-box {
    background-color: #f3f3f3;
    padding: 12px;
    border-radius: 6px;
    word-break: break-all;
    font-family: monospace;
    font-size: 14px;
    margin: 20px 0;
  }

  .footer {
    font-size: 14px;
    color: #777;
    margin-top: 30px;
  }

  .footer a {
    color: #059669;
    text-decoration: none;
    text-decoration: underline;
  }

  @media (max-width: 600px) {
    body {
      padding: 20px;
    }
    .container {
      padding: 25px 16px;
    }
  }
</style>
</head>
<body>
<div class="container">
  <div style="text-align: left; margin-bottom: 20px;">
<img src="https://reelsync-beta-public-bucket.s3.us-east-1.amazonaws.com/logo_reelsync-IthkHd.png"
      alt="ReelSync.io Logo"
      width="150"
      style="display: block;">
    </div>

  <p>Hi ${name},</p>

  <p>
  You’ve been invited to Reelsync.io as an Additional Client. Sign in with your email '${email}'.
  </p>

  <p>
    Before signing in, please set a strong password using this link:
  </p>

  <div class="link-box">
    <a href="${resetPasswordLink}" target="_blank">${resetPasswordLink}</a>
  </div>

  <p>
    Thank you
  </p>

  <p class="footer">
    Questions or FAQ? Contact us at <a href="mailto:support@reelsync.io">support@reelsync.io</a>.
    For more information about Reelsync.io, visit <a href="https://www.reelsync.io">www.reelsync.io</a>.
  </p>
</div>
</body>
</html>
  `;
    }

    static forgetPasswordEmailHtml(name: string, resetPasswordLink: string): string {
        return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <style>
    body {
      margin: 0;
      padding: 20px;
      font-family: Inter, sans-serif;
      background-color: #f5f5f5;
    }

    .container {
      background-color: #ffffff;
      max-width: 600px;
      margin: 0 auto;
      padding: 40px 30px;
      border-radius: 8px;
      box-shadow: 0 0 10px rgba(0,0,0,0.05);
    }

    h3 {
      font-size: 20px;
      font-weight: 400;
      text-align: center;
    }

    p {
      font-size: 16px;
      line-height: 24px;
      color: gray;
      text-align: center;
    }

    .link-box {
      word-break: break-all;
      font-size: 14px;
      margin: 20px 0;
      text-align: center;
    }

    .link-box a {
      color: black;
      text-decoration: underline;
    }

    h4 {
      text-align: center;
      width: fit-content;
      margin: auto;
      font-weight: 400;
    }

    @media (max-width: 600px) {
      body {
        padding: 20px;
      }
      .container {
        padding: 25px 16px;
      }
    }
  </style>
</head>
<body>
  <div class="container">

    <!-- Logo -->
    <div style="text-align: center; margin-bottom: 20px;">
      <img 
        src="https://app-beta.htv.vc/htv-logo.png"
        alt="HTV Logo"
        width="60"
        style="display: block; margin: auto;"
      />
    </div>

    <!-- Greeting -->
    <h3 style="margin-bottom: 0;">Hi, ${name}</h3>

    <h3>
      Reset your password
    </h3>

    <!-- Message -->
    <p style="margin-top: 60px;">
      We received a request to reset your HTV account password.
    </p>

    <p style="margin-top: 10px;">
      You can reset your password by clicking the link below:
    </p>

    <!-- Reset Link -->
    <div class="link-box">
      <a href="${resetPasswordLink}" target="_blank">
        ${resetPasswordLink}
      </a>
    </div>

    <!-- Security Notice -->
    <p style="font-size: 14px; margin-top: 20px;">
      If you didn’t request this, you can safely ignore this email.
      Your password will remain unchanged.
    </p>

    <!-- Divider -->
    <div style="width: 100%; text-align: center; margin-bottom: 16px;">
      <h4 style="border-top: 1px solid lightgray; padding-top: 16px; margin-top: 40px;">
        What is HTV
      </h4>
    </div>

    <!-- About -->
    <p style="margin-top: 0;">
      We invest in and support founders with a maniacal obsession to solve the
      biggest challenges in housing.
    </p>

    <!-- Social -->
    <div style="text-align: center;">
      <a href="https://x.com/clangfordvc" style="text-decoration: none;">
        <img 
          src="https://app-beta.htv.vc/XLogo.png" 
          alt="X Logo"
          width="24"
        />
      </a>
      <a href="https://www.linkedin.com/in/christopher-langford-87199216/" style="text-decoration: none;">
        <img 
          src="https://app-beta.htv.vc/LinkedinLogo.png" 
          alt="LinkedIn Logo"
          width="24"
          style="margin-left: 16px;"
        />
      </a>
    </div>

    <!-- Footer -->
    <p style="font-size: 12px; margin-bottom: 0;">
      Copyright © 2025
    </p>
    <p style="font-size: 12px; margin-top: 0;">
      HTV. 520 Elliot St. Charlotte, NC 28202
    </p>

  </div>
</body>
</html>
`;
    }

    static sendStageUpdateEmail(projectName: string, stageName: string, link: string) {
        return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
</head>
<body style="margin: 0; padding: 20px; font-family: Arial, sans-serif; background-color: #f5f5f5;">
<div style="background-color: #ffffff; max-width: 600px; margin: 0 auto; padding: 40px 30px; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.05);">
<div style="text-align: left; margin-bottom: 20px;">
<img src="https://reelsync-beta-public-bucket.s3.us-east-1.amazonaws.com/logo_reelsync-IthkHd.png"
alt="ReelSync.io Logo"
width="150"
style="display: block;">
</div>

<p style="font-size: 16px; line-height: 2.3; margin: 10px 0 25px 0;">Hi,</p>

<p style="font-size: 16px; line-height: 2.3; margin: 10px 0 25px 0;">
Your ${projectName} current activity is below:
</p>

<div style="display: flex; margin-bottom: 25px;">
<div style="position: relative; background: #10B981; width: 28px; height: 28px; border-radius: 999px; margin-right: 10px;">
<img src="https://reelsync-beta-public-bucket.s3.us-east-1.amazonaws.com/Frame%201000008731_reelsync-4tIR6w.png"
alt="ReelSync.io Logo"
width="28"
style="display: block;">
</div>

<div style="margin-top: 5px; margin-right: 10px;">
${stageName}
</div>

<div style="display: inline-block; margin-top: 5px; background: #ECFDF5; border-radius: 12px; padding: 2px 6px; color: #15803D;">
Done
</div>
</div>

<p style="font-size: 16px; line-height: 2.3; margin: 10px 0;">
To track all the stages with their task details use following link:
</p>

<div style="padding: 12px; border-radius: 6px; word-break: break-word; font-family: monospace; font-size: 14px; margin: 20px 0; background-color: #f3f3f3;">
<a href="${link}" target="_blank" style="color: inherit; text-decoration: none;">${link}</a>
</div>

<p style="font-size: 16px; line-height: 2.3; margin: 10px 0;">
Thank you
</p>

<p style="font-size: 14px; color: #777; margin-top: 30px;">
Questions or FAQ? Contact us at 
<a href="mailto:support@reelsync.io" style="color: #059669; text-decoration: underline;">support@reelsync.io</a>.
For more information about Reelsync.io, visit 
<a href="https://www.reelsync.io" style="color: #059669; text-decoration: underline;">www.reelsync.io</a>.
</p>
</div>
</body>
</html>
`;
    }

    //     static sendUserInviteEmailHtmlV2(email: string, resetPasswordLink: string, time: string): string {
    //         return `
    // <!DOCTYPE html>
    // <html lang="en">
    // <head>
    //   <meta charset="UTF-8" />
    //   <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    //   <title>ReelSync.io Verification Email</title>
    //   <style>
    //     body {
    //       margin: 0;
    //       padding: 20px;
    //       font-family: Arial, sans-serif;
    //       background-color: #f5f5f5;
    //     }

    //     .container {
    //       background-color: #ffffff;
    //       max-width: 600px;
    //       margin: 0 auto;
    //       padding: 30px 20px;
    //       border-radius: 8px;
    //       box-shadow: 0 0 10px rgba(0,0,0,0.05);
    //     }

    //     .logo {
    //       display: flex;
    //       align-items: center;
    //       gap: 8px;
    //       margin-bottom: 20px;
    //     }

    //     .logo img {
    //       height: 32px;
    //     }

    //     h1 {
    //       font-size: 20px;
    //       margin-bottom: 20px;
    //     }

    //     p {
    //       font-size: 16px;
    //       line-height: 1.5;
    //       margin: 10px 0;
    //     }

    //     .link-box {
    //       background-color: #f3f3f3;
    //       padding: 12px;
    //       border-radius: 6px;
    //       word-break: break-all;
    //       font-family: monospace;
    //       font-size: 14px;
    //       margin: 20px 0;
    //     }

    //     .footer {
    //       font-size: 14px;
    //       color: #777;
    //       margin-top: 30px;
    //     }

    //     .footer a {
    //       color: #00aaff;
    //       text-decoration: none;
    //     }

    //     @media (max-width: 600px) {
    //       body {
    //         padding: 20px;
    //       }
    //       .container {
    //         padding: 25px 16px;
    //       }
    //     }
    //   </style>
    // </head>
    // <body>
    //   <div class="container">
    //     <div style="text-align: left; margin-bottom: 20px;">
    // <img src="https://reelsync-beta-public-bucket.s3.us-east-1.amazonaws.com/logo_reelsync-IthkHd.png"
    //         alt="ReelSync.io Logo"
    //         width="150"
    //         style="display: block;">
    //       </div>

    //     <p>Hi there,</p>

    //     <p>
    //       You have requested reelsync.io account using the email address ${email}.
    //     </p>

    //     <p>
    //       Use the following link to verify your email address. This link is valid for ${time}.
    //     </p>

    //     <div class="link-box">
    //       <a href="${resetPasswordLink}" target="_blank">${resetPasswordLink}</a>
    //     </div>

    //     <p class="footer">
    //       If you did not sign up for this account you can ignore this email.
    //     </p>

    //     <p class="footer">
    //       Questions or FAQ? Contact us at <a href="mailto:support@reelsync.io">support@reelsync.io</a>.
    //       For more information about Reelsync.io, visit <a href="https://www.reelsync.io">www.reelsync.io</a>.
    //     </p>
    //   </div>
    // </body>
    // </html>
    // `;
    //     }
}
