// 5-  In this task, you will:
//     create a file named email-sender
// npm install nodemailer (https://www.w3schools.com/nodejs/nodejs_email.asp)
//     Try to send your self email using this
const nodemailer = require('nodemailer');

// Create a transporter object using SMTP transport
let transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'user@gmail.com', // replace with your email
        pass: 'password' // replace with your email password or app password
    }
});

// Set up email data
let mailOptions = {
    from: 'user@gmail.com', // replace with your email
    to: 'user@gmail.com', // replace with recipient email
    subject: 'Test Email from Node.js',
    text: 'Hello! This is a test email sent from a Node.js application.'
};
// Send email
transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
        return console.log('Error occurred: ' + error.message);
    }
    console.log('Email sent: ' + info.response);
});
