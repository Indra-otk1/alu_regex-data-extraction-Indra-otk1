const fs = require('fs');

const input = fs.readFileSync('sample-input.txt', 'utf8');

function safety(text) {
  const danger = [
    /<script/i,
    /javascript\s*:/i,
    /data\s*:\s*text\/html/i,
    /on\w+\s*=/i,
    /eval\s*\(/i
  ];
  return !danger.some(p => p.test(text));
}

function emails(text) {
  const regex = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
  const matches = text.match(regex) || [];
  return matches.map(e => {
    const [user, domain] = e.split('@');
    return user.slice(0,2) + '***@' + domain;
  });
}

function urls(text) {
  const regex = /https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_+.~#?&/=]*)/gi;
  return text.match(regex) || [];
}

function phone_numbers(text) {
  const regex = /(?:\+\d{1,3}\s?)?(?:\(\d{1,4}\)\s?|\d{3,4}[-.\s]?)?\d{3}[-.\s]?\d{3,4}/g;
  const matches = text.match(regex) || [];
  return matches.map(p => {
    const digits = p.replace(/\D/g, '');
    return digits.length >= 4 ? '***-***-' + digits.slice(-4) : p;
  });
}

function hashtags(text) {
  const regex = /#[a-zA-Z0-9_]{1,}/g;
  return text.match(regex) || [];
}

function currency(text) {
  const regex = /[€£$]\s*[\d,]+(?:\.\d{1,2})?/g;
  return text.match(regex) || [];
}

function extract(text) {
  if (!safety(text)) {
    console.log("Input refused, error detected");
    return;
  }

  const result = {
    extracted: {
      emails: emails(text),
      urls: urls(text),
      phoneNumbers: phone_numbers(text),
      hashtags: hashtags(text),
      currency: currency(text)
    }
  };

  console.log(JSON.stringify(result, null, 2));
}

extract(input);
