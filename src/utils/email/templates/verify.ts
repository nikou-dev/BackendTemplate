export function buildVerificationEmail(
  username: string,
  verificationLink: string,
) {
  return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="color-scheme" content="light">
        <title>Verify Your Account</title>
      </head>
      <body style="
        margin: 0;
        padding: 0;
        background-color: #f4f6f8;
        font-family: Arial, Helvetica, sans-serif;
        color: #1f2937;
      ">
        <table
          role="presentation"
          width="100%"
          cellspacing="0"
          cellpadding="0"
          border="0"
          style="background-color: #f4f6f8; padding: 40px 16px;"
        >
          <tr>
            <td align="center">
              <table
                role="presentation"
                width="100%"
                cellspacing="0"
                cellpadding="0"
                border="0"
                style="
                  max-width: 560px;
                  background-color: #ffffff;
                  border-radius: 12px;
                  overflow: hidden;
                  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
                "
              >
                <tr>
                  <td style="padding: 40px 40px 36px; text-align: center;">
                    <h1 style="
                      margin: 0 0 16px;
                      font-size: 24px;
                      line-height: 32px;
                      font-weight: 700;
                      color: #111827;
                    ">
                      Verify your account
                    </h1>

                    <p style="
                      margin: 0 0 28px;
                      font-size: 16px;
                      line-height: 24px;
                      color: #4b5563;
                    ">
                      Hello ${username},<br><br>
                      Please verify your account by clicking the button below.
                    </p>

                    <table
                      role="presentation"
                      cellspacing="0"
                      cellpadding="0"
                      border="0"
                      align="center"
                    >
                      <tr>
                        <td
                          align="center"
                          style="
                            border-radius: 8px;
                            background-color: #2563eb;
                          "
                        >
                          <a
                            href="${verificationLink}"
                            target="_blank"
                            style="
                              display: inline-block;
                              padding: 13px 28px;
                              font-size: 16px;
                              line-height: 24px;
                              font-weight: 600;
                              color: #ffffff;
                              text-decoration: none;
                              border-radius: 8px;
                            "
                          >
                            Verify Account
                          </a>
                        </td>
                      </tr>
                    </table>

                    <p style="
                      margin: 28px 0 0;
                      font-size: 13px;
                      line-height: 20px;
                      color: #6b7280;
                    ">
                      If you did not request this verification, you can safely
                      ignore this email.
                    </p>
                  </td>
                </tr>
              </table>

              <p style="
                margin: 20px 0 0;
                font-size: 12px;
                line-height: 18px;
                color: #9ca3af;
                text-align: center;
              ">
                This is an automated message. Please do not reply to this email.
              </p>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `;
}

export default buildVerificationEmail;
