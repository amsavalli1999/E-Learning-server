// import { createTransport } from "nodemailer";

// const sendMail = async(email, subject, data) =>{
//     const transport = createTransport({
//         host:"smtp.gmail.com",
//         port:465,
//         auth:{
//             user:process.env.Gmail,
//             pass:process.env.Password,
//         },
//     });

//     const html = `<!DOCTYPE html>
//     <html lang="en">
//     <head>
//     <meta charset ="UTF-8">
//     <meta name="viewport" content="width=device-width,initial-scale=1.0">
//     <title>OTP Verification</title>
//     <style>
//     body{
//     font-family:Arial,sans-serif;
//     margin:0;
//     padding:0;
//     display:flex;
//     justify-content:center;
//     align-items:center
//     height:100vh;
//     }
//     .container{
//     background-color:#fff;
//     padding:20px;
// border-radius:8px;
// box-shadow:0 2px 4px rgba(0,0,0,0.1);
// text-align:center;
//     }
// h1{
// color:red;

// }
// p{
// margin-bottom:2px;
// color:#666;
// }
// .otp{
// font-size:36px;
// color:#7b68ee;
// margin-bottom:30px;
// }
// </style>
// </head>
// <body>
// <div className="container>
// <h1>OTP Verification</h1>
// <p>Hello ${data.name} your (One-Time Passward) for your account verification is.</p>
// <p className="otp">${data.otp}</p>
// </div>
// </body>
// </html>`;
//     await transport.sendMail({
//         from:process.env.Gmail,
//         to:email,
//         subject,
//         html
//     })
// };

// export default sendMail;
import { createTransport } from "nodemailer";

const sendMail = async (email, subject, data) => {
  const transport = createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true, // required for SSL
    auth: {
      user: process.env.GMAIL,     // must match your .env
      pass: process.env.PASSWORD,  // Gmail App Password
    },
  });

  const html = `<!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1.0" />
    <title>OTP Verification</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        margin: 0;
        padding: 0;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
        background: #f4f4f4;
      }
      .container {
        background-color: #fff;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        text-align: center;
        max-width: 400px;
      }
      h1 {
        color: red;
      }
      p {
        margin-bottom: 10px;
        color: #444;
      }
      .otp {
        font-size: 36px;
        font-weight: bold;
        color: #7b68ee;
        margin-top: 20px;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <h1>OTP Verification</h1>
      <p>Hello <b>${data.name}</b>,</p>
      <p>Your One-Time Password (OTP) for account verification is:</p>
      <p class="otp">${data.otp}</p>
    </div>
  </body>
  </html>`;

  await transport.sendMail({
    from: `"E-Learning" <${process.env.GMAIL}>`,
    to: email,
    subject,
    html,
  });
};

export default sendMail;
