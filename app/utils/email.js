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

// Log only an allowlisted reason and HTTP status, never the provider body,
// credentials, addresses, or information submitted through the contact form.
function emailFailure(error) {
  const statusValue = error?.response?.status ?? error?.statusCode ?? error?.status;
  const status = typeof statusValue === 'number' && Number.isInteger(statusValue) &&
    statusValue >= 400 && statusValue <= 599 ? statusValue : null;
  const detail = [
    typeof error === 'string' ? error : null,
    error?.message, error?.error, error?.response?.data?.error,
    error?.response?.data?.message, error?.response?.body?.error,
  ].filter((value) => typeof value === 'string').join(' ').slice(0, 2000);
  if (/\b(from address|from email|sender|sending domain|from field)\b/i.test(detail)) return { status, reason: 'sender' };
  if (/\b(verification|verify your|account|subscription|credits?|balance|trial)\b/i.test(detail)) return { status, reason: 'account' };
  if (status === 401 || status === 403 || /\b(api[ -]?key|unauthorized|authentication|permission|access denied)\b/i.test(detail)) return { status, reason: 'authorization' };
  if (status === 429 || /\b(rate limit|too many requests)\b/i.test(detail)) return { status, reason: 'rate-limit' };
  if (/\b(timeout|timed out|econnreset|enotfound|network)\b/i.test(detail)) return { status, reason: 'network' };
  return { status, reason: 'unclassified' };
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
      subject: 'New Website Inquiry | Valley Allergy + Wellness',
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
    if (response?.success === true) {
      console.info('Contact form: email provider accepted the message.');
      return { status: 'sent' };
    }
    console.error('Contact form: email provider did not accept the message.', emailFailure(response));
  } catch (error) {
    console.error('Contact form: email provider request failed.', emailFailure(error));
  }
  return { status: 'unavailable' };
}
