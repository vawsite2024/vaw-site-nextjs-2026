'use server';

const services = new Set([
  'Free Consult Call',
  'Schedule Initial Visit ($185)',
  'Schedule a Follow Up Visit ($85)',
  'Interested in Packages',
]);

function field(formData, name) {
  const value = formData.get(name);
  return typeof value === 'string' ? value.trim() : '';
}

export async function sendEmail(_previousState, formData) {
  const firstName = field(formData, 'firstname');
  const lastName = field(formData, 'lastname');
  const email = field(formData, 'email');
  const phone = field(formData, 'phone');
  const message = field(formData, 'message');
  const service = field(formData, 'services');
  if (
    !firstName || firstName.length > 100 || !lastName || lastName.length > 100 ||
    !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) || email.length > 254 ||
    phone.length > 50 || !message || message.length > 4000 || !services.has(service)
  ) {
    return { status: 'invalid' };
  }

  const apiKey = process.env.ELASTIC_EMAIL_API_KEY;
  if (!apiKey) {
    console.error('Contact form: email service is not configured.');
    return { status: 'unavailable' };
  }

  try {
    const EmailClient = require('elasticemail-webapiclient').client;
    const provider = new EmailClient({
      apiKey, apiUri: 'https://api.elasticemail.com/', apiVersion: 'v2',
    });
    const from = process.env.ELASTIC_EMAIL_FROM?.trim();
    const response = await provider.Email.Send({
      ...(from ? { from } : {}),
      subject: 'vaw site contact form',
      to: 'ValleyAllergyAndWellness@outlook.com',
      fromName: 'Valley Allergy + Wellness',
      replyTo: email,
      bodyType: 'Plain',
      body: [
        'Name: ' + firstName + ' ' + lastName,
        'Email: ' + email,
        'Phone: ' + (phone || 'Not provided'),
        'Service: ' + service,
        '',
        message,
      ].join('\n'),
    });
    if (response?.success === true) return { status: 'sent' };
    console.error('Contact form: email provider did not accept the message.');
  } catch {
    console.error('Contact form: email provider request failed.');
  }
  return { status: 'unavailable' };
}
