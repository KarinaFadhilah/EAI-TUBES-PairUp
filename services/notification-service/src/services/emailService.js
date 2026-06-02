export const sendEmail = async (to, subject, htmlContent) => {
  console.log('\n====================================================');
  console.log(`✉️  [EMAIL NOTIFICATION SENT]`);
  console.log(`👥 To      : ${to}`);
  console.log(`📌 Subject : ${subject}`);
  console.log('----------------------------------------------------');
  console.log(htmlContent);
  console.log('====================================================\n');
  return true;
};
